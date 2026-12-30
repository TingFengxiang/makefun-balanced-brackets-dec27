const { mkdirSync, readdirSync, readFileSync, writeFileSync } = require('node:fs');

const closerByOpener = new Map([
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
]);
const closingBrackets = new Set(closerByOpener.values());

function isBalanced(line) {
  const expected = [];
  for (const ch of line) {
    const closer = closerByOpener.get(ch);
    if (closer !== undefined) {
      expected.push(closer);
    } else if (closingBrackets.has(ch) && expected.pop() !== ch) {
      return false;
    }
  }
  return expected.length === 0;
}

function answersFor(text) {
  const lines = text.split('\n');
  lines.pop(); // The final LF leaves one extra field.
  return lines.map(line => isBalanced(line) ? 'true\n' : 'false\n').join('');
}

function main() {
  const entries = readdirSync('/input', { withFileTypes: true });
  const input = entries.find(entry => entry.isFile() && entry.name.endsWith('.in'));
  if (!input) throw new Error('Missing .in file in /input');
  const outputName = input.name.replace(/\.in$/, '.out');
  const text = readFileSync(`/input/${input.name}`, 'utf8');
  mkdirSync('/output', { recursive: true });
  writeFileSync(`/output/${outputName}`, answersFor(text));
}

main();
