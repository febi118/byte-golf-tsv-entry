import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// The grader puts one <id>.in file in the input directory and expects
// the sorted rows in <id>.out in the output directory.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inputDir)[0];
const outputName = inputName.slice(0, -2) + "out";

// Compare two second-field keys the numeric-aware way: runs of digits
// compare by value (leading zeros do not matter), every other
// character compares by its ASCII code, and a key that runs out
// first comes first.
function compareKeys(a: string, b: string): number {
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const ca = a[i];
    const cb = b[j];
    if (ca >= "0" && ca <= "9" && cb >= "0" && cb <= "9") {
      let runA = "";
      let runB = "";
      while (i < a.length && a[i] >= "0" && a[i] <= "9") runA += a[i++];
      while (j < b.length && b[j] >= "0" && b[j] <= "9") runB += b[j++];
      const valueA = runA.replace(/^0+/, "");
      const valueB = runB.replace(/^0+/, "");
      if (valueA.length !== valueB.length) {
        return valueA.length - valueB.length;
      }
      if (valueA !== valueB) return valueA < valueB ? -1 : 1;
      // Equal numeric value: keep comparing what follows.
    } else {
      if (ca !== cb) return ca < cb ? -1 : 1;
      i++;
      j++;
    }
  }
  // Whichever key still has characters left sorts after the other.
  return a.length - i - (b.length - j);
}

const text = readFileSync(inputDir + "/" + inputName, "utf8");
// Every row ends with a line feed, so dropping the final empty piece
// leaves exactly the rows, unchanged.
const rows = text.slice(0, -1).split("\n");
// Array.prototype.sort is stable, so rows with equal keys keep their
// input order. Only the second field decides the order.
rows.sort((rowA, rowB) =>
  compareKeys(rowA.split("\t")[1], rowB.split("\t")[1]),
);
writeFileSync(outputDir + "/" + outputName, rows.join("\n") + "\n");
