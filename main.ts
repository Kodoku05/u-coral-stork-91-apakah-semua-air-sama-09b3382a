import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const line = 'Tidak: laut asin karena garam, air mata karena kenyataan—H2O sama, beban beda.';

function validate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 140 || text.trim().length === 0 || /[\r\n]/u.test(text)) {
    throw new Error(`Invalid entry: ${codePoints} code points`);
  }
}

async function main(): Promise<void> {
  validate(line);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, 'entry.txt'), line, 'utf8');
}

main().catch((error: unknown) => {
  console.error(`Entry generation failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
