#!/usr/bin/env node
// `npm run setup`: clones the code repo (AWS CodeCommit) into core/.
// core/ is in .gitignore: this repo holds only the shared knowledge base.
// This script never asks for or stores a password or an AWS key.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createInterface, emitKeypressEvents } from 'node:readline';
import { fileURLToPath } from 'node:url';

const REGION_HOST = 'git-codecommit.ap-south-1.amazonaws.com';
const REPO = 'hackathon-2026-team-top-table';
// https://docs.aws.amazon.com/codecommit/latest/userguide/regions.html#regions-fingerprints
const HOST_FINGERPRINT = 'SHA256:hUKwnTj7+Xpx4Kddb6p45j4RazIJ4IhAMD8k29itOfE';
const HTTPS_URL = `https://${REGION_HOST}/v1/repos/${REPO}`;
const SSH_URL = `ssh://${REGION_HOST}/v1/repos/${REPO}`;

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CORE = join(ROOT, 'core');
const TARGET = join(CORE, REPO);
const SHOWN = `core/${REPO}`;

const useColor = !process.env.NO_COLOR;
const paint = (code) => (text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
const bold = paint('1');
const dim = paint('2');
const red = paint('31');
const green = paint('32');
const yellow = paint('33');
const cyan = paint('36');

const ok = (text) => console.log(`${green('✔')} ${text}`);
const info = (text) => console.log(`${cyan('ℹ')} ${text}`);
const warn = (text) => console.log(`${yellow('!')} ${text}`);

function fail(text) {
  console.error(`${red('✖')} ${text}`);
  process.exit(1);
}

function cancel() {
  process.stdout.write('\x1b[?25h\n');
  warn('Setup cancelled.');
  process.exit(130);
}

/** Arrow-key menu. Number keys also work. Resolves with the value of the choice. */
function menu(title, choices) {
  return new Promise((resolve) => {
    let index = 0;
    const draw = (first) => {
      if (!first) process.stdout.write(`\x1b[${choices.length}A`);
      choices.forEach((choice, i) => {
        const active = i === index;
        const label = active ? cyan(bold(choice.label)) : choice.label;
        process.stdout.write(`\x1b[2K${active ? cyan('❯') : ' '} ${i + 1}. ${label}  ${dim(choice.hint)}\n`);
      });
    };
    const done = () => {
      process.stdin.off('keypress', onKey);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdout.write('\x1b[?25h');
      resolve(choices[index].value);
    };
    const onKey = (char, key = {}) => {
      if ((key.ctrl && key.name === 'c') || key.name === 'escape') cancel();
      if (key.name === 'up' || key.name === 'k') index = (index + choices.length - 1) % choices.length;
      else if (key.name === 'down' || key.name === 'j') index = (index + 1) % choices.length;
      else if (Number(char) >= 1 && Number(char) <= choices.length) index = Number(char) - 1;
      else if (key.name !== 'return') return;
      draw(false);
      if (key.name === 'return') done();
    };

    console.log(`\n${bold(title)} ${dim('(↑/↓ and Enter)')}`);
    process.stdout.write('\x1b[?25l');
    emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.on('keypress', onKey);
    process.stdin.resume();
    draw(true);
  });
}

function ask(question, fallback = '') {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    rl.on('SIGINT', cancel);
    const suffix = fallback ? dim(` [${fallback}]`) : '';
    rl.question(`${cyan('?')} ${question}${suffix}: `, (answer) => {
      rl.close();
      resolve(answer.trim() || fallback);
    });
  });
}

const has = (command) => !spawnSync(command, ['--version'], { stdio: 'ignore' }).error;

const git = (args) => spawnSync('git', args, { stdio: 'inherit' }).status === 0;

const expandHome = (path) => path.replace(/^~(?=$|[\\/])/, homedir());

/** The first RSA key in ~/.ssh that has both files. CodeCommit needs RSA. */
function findRsaKey() {
  const dir = join(homedir(), '.ssh');
  if (!existsSync(dir)) return '';
  const name = readdirSync(dir)
    .filter((file) => file.endsWith('.pub') && existsSync(join(dir, file.slice(0, -4))))
    .find((file) => readFileSync(join(dir, file), 'utf8').startsWith('ssh-rsa '));
  return name ? `~/.ssh/${name.slice(0, -4)}` : '';
}

/** True if ~/.ssh/config already gives an SSH key ID as the user name for CodeCommit. */
function sshConfigHasKeyId() {
  const result = spawnSync('ssh', ['-G', REGION_HOST], { encoding: 'utf8' });
  return /^user APKA/m.test(result.stdout || '');
}

/** SSH: the user name is the SSH key ID that IAM shows after you upload a public key. */
async function sshPlan() {
  info('Before this: upload your public key in IAM → Users → you → Security credentials → SSH public keys.');
  info(`No key yet? Run: ${bold('ssh-keygen -t rsa -b 4096 -f ~/.ssh/codecommit_rsa')}`);

  const fromConfig = sshConfigHasKeyId();
  let keyId;
  for (;;) {
    keyId = await ask(`SSH key ID (starts with APKA${fromConfig ? ', empty = from ~/.ssh/config' : ''})`);
    if (/^APKA[A-Z0-9]+$/.test(keyId) || (!keyId && fromConfig)) break;
    warn('IAM shows the SSH key ID after you upload the public key. It starts with APKA.');
  }

  const found = findRsaKey();
  let keyPath;
  for (;;) {
    keyPath = await ask('Private key file (empty = SSH default)', found);
    if (!keyPath) break;
    if (/["$`]/.test(keyPath)) warn('The path cannot contain " $ or `.');
    else if (!existsSync(expandHome(keyPath))) warn(`No file at ${keyPath}`);
    else break;
  }
  if (keyPath && existsSync(`${expandHome(keyPath)}.pub`)) {
    info(`The public key in IAM must be ${keyPath}.pub`);
  }
  info('On the first connection SSH asks "continue connecting?". Type yes if the fingerprint is:');
  console.log(`  ${bold(HOST_FINGERPRINT)}`);

  const url = keyId ? SSH_URL.replace('ssh://', `ssh://${keyId}@`) : SSH_URL;
  const config = keyPath
    ? [`core.sshCommand=ssh -i "${expandHome(keyPath).replaceAll('\\', '/')}" -o IdentitiesOnly=yes`]
    : [];
  return { url, config, help: 'Check the SSH key ID, the key file, and that the public key is in IAM.' };
}

/** HTTPS Git credentials: Git asks for the user name and password itself. */
async function passwordPlan() {
  info('Use the HTTPS Git credentials from IAM → Users → you → Security credentials → CodeCommit.');
  info('Git asks for the user name and password. This script does not see them.');
  return { url: HTTPS_URL, config: [], help: 'Check the Git user name and password. These are not your AWS console login.' };
}

/** AWS access key or session token: the AWS CLI signs each Git request. */
async function tokenPlan() {
  if (!has('aws')) fail('The AWS CLI is not installed. Install it, or choose SSH or ID and password.');

  let profile;
  for (;;) {
    profile = await ask('AWS CLI profile name', process.env.AWS_PROFILE || 'default');
    if (/^[\w.@-]+$/.test(profile)) break;
    warn('Use only letters, digits, and . _ @ -');
  }

  const check = () =>
    spawnSync('aws', ['sts', 'get-caller-identity', '--profile', profile], { stdio: 'ignore' }).status === 0;
  if (!check()) {
    warn(`The profile "${profile}" has no working keys.`);
    info('The AWS CLI now asks for your keys and saves them on your machine, outside this repo.');
    spawnSync('aws', ['configure', '--profile', profile], { stdio: 'inherit' });
    info(`With a session token, also run: ${bold(`aws configure set aws_session_token <token> --profile ${profile}`)}`);
    if (!check()) fail(`The profile "${profile}" still does not work. Correct it and run the setup again.`);
  }
  ok(`AWS profile "${profile}" works.`);

  return {
    url: HTTPS_URL,
    // The empty value removes other credential helpers for this clone only.
    config: [
      'credential.helper=',
      `credential.helper=!aws --profile ${profile} codecommit credential-helper $@`,
      'credential.UseHttpPath=true',
    ],
    help: 'Check that your IAM user can read this CodeCommit repository.',
  };
}

async function main() {
  console.log(`\n${cyan(bold('  Team Top Table · project setup'))}`);
  console.log(dim(`  Code repo ${REPO} → ${SHOWN}`));

  if (!process.stdin.isTTY) fail('Run this in an interactive terminal: npm run setup');
  if (!has('git')) fail('Git is not installed.');

  if (existsSync(join(TARGET, '.git'))) {
    ok(`The code is already cloned in ${SHOWN}.`);
    const action = await menu('What do you want to do?', [
      { label: 'Pull latest', hint: 'git pull in the code repo', value: 'pull' },
      { label: 'Exit', hint: 'change nothing', value: 'exit' },
    ]);
    if (action === 'pull') {
      if (!git(['-C', TARGET, 'pull', '--no-rebase'])) fail('Pull failed. Read the message from Git above.');
      ok('The code is up to date.');
    }
    return;
  }
  if (existsSync(TARGET) && readdirSync(TARGET).length) {
    fail(`${SHOWN} has files but is not a Git repo. Move it away, then run the setup again.`);
  }

  const method = await menu('How do you want to clone the code repo?', [
    { label: 'SSH', hint: 'SSH key uploaded to IAM', value: sshPlan },
    { label: 'ID and password', hint: 'HTTPS Git credentials from IAM', value: passwordPlan },
    { label: 'Token', hint: 'AWS access key or session token, with the AWS CLI', value: tokenPlan },
  ]);
  console.log();
  const { url, config, help } = await method();

  mkdirSync(CORE, { recursive: true });
  console.log();
  info(`Cloning into ${SHOWN} …`);
  if (!git(['clone', ...config.flatMap((entry) => ['--config', entry]), url, TARGET])) {
    fail(`Clone failed. ${help}`);
  }

  console.log();
  ok(bold('Setup complete.'));
  console.log(`  Code:            ${cyan(SHOWN)}  ${dim('(commit and push inside this folder)')}`);
  console.log(`  Knowledge base:  ${cyan('this root repo')}  ${dim('(core/ is ignored here)')}\n`);
}

main().catch((error) => fail(error.message));
