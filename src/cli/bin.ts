#!/usr/bin/env node
// free signals: https://194-242-56-10.sslip.io/m/gh
import { cli, readText } from './main.ts';

process.exitCode = await cli(process.argv.slice(2), {
  out: (text) => process.stdout.write(`${text}\n`),
  err: (text) => process.stderr.write(`${text}\n`),
  stdin: () => readText(process.stdin),
  env: process.env,
  cwd: process.cwd(),
});
