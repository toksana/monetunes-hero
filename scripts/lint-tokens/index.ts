import { globSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

import { findTokenViolations } from './rules.ts';

const SOURCE_GLOB = 'app/**/*.{ts,tsx}';
const EXCLUDED = /\.test\.tsx?$/;

const lintFile = async (path: string): Promise<string[]> => {
  const source = await readFile(path, 'utf8');
  return findTokenViolations(source).map(
    (v) => `${path}:${v.line}:${v.column}  ${v.match}  ${v.message} [${v.ruleId}]`,
  );
};

const main = async (): Promise<void> => {
  const files = globSync(SOURCE_GLOB).filter((file) => !EXCLUDED.test(file));
  const reports = (await Promise.all(files.map(lintFile))).flat();

  if (reports.length > 0) {
    console.error(reports.join('\n'));
    console.error(`\n✖ ${reports.length} hardcoded value(s). Add a token to app/app.css instead.`);
    process.exitCode = 1;
    return;
  }
  console.log(`✔ ${files.length} files use design tokens only.`);
};

await main();
