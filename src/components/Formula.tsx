import { Fragment } from 'react';

/** The formula itself; a few catalog entries carry a note after a slash. */
const plain = (value: string) => value.split(' / ')[0];

/** Sets a formula with its subscripts: digits after a letter or bracket, and a repeating "n". */
export default function Formula({ value }: { value: string }) {
  const runs: { text: string; sub: boolean }[] = [];
  let previous = '';
  for (const char of plain(value)) {
    const last = runs[runs.length - 1];
    const isDigit = char >= '0' && char <= '9';
    const sub = isDigit
      ? /[A-Za-z)]/.test(previous) || Boolean(last?.sub)
      : char === 'n' && previous === ')';
    if (last && last.sub === sub) last.text += char;
    else runs.push({ text: char, sub });
    previous = char;
  }
  // A long formula may wrap, but only before an element or a bracket, never inside one.
  return (
    <>
      {runs.map((run, i) =>
        run.sub ? (
          <sub key={i}>{run.text}</sub>
        ) : (
          <Fragment key={i}>
            {run.text.split(/(?=[A-Z(])/).map((piece, j) => (
              <Fragment key={j}>{i + j > 0 && /^[A-Z(]/.test(piece) && <wbr />}{piece}</Fragment>
            ))}
          </Fragment>
        )
      )}
    </>
  );
}

/** Longer formulas step down in size so they stay on the field. */
export function formulaSize(value: string) {
  const length = plain(value).length;
  if (length <= 5) return 'fx fx--s';
  if (length <= 8) return 'fx fx--m';
  if (length <= 13) return 'fx fx--l';
  return 'fx fx--xl';
}
