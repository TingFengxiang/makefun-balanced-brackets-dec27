const { readFileSync } = require('node:fs');

const closingFor = new Map([
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
]);
const closers = new Set(closingFor.values());

function isBalanced(line) {
  const expectedClosers = [];

  for (const character of line) {
    const closer = closingFor.get(character);
    if (closer !== undefined) {
      expectedClosers.push(closer);
    } else if (closers.has(character) && expectedClosers.pop() !== character) {
      return false;
    }
  }

  return expectedClosers.length === 0;
}

function checkLines(input) {
  const lines = input.split('\n');
  // Drop only the empty field after the last newline, preserving blank lines.
  if (lines.at(-1) === '') {
    lines.pop();
  }

  return lines.map(line => `${isBalanced(line)}\n`).join('');
}

const input = readFileSync(0, 'utf8');
process.stdout.write(checkLines(input));
