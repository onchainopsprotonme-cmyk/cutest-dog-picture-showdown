// Cutest Dog Picture Showdown — entry program.
//
// The picture is entry.jpg beside this file: one AI-generated portrait of a
// fluffy cream terrier puppy in a wildflower meadow. The gate reads
// /output/entry.png, so this program copies the JPEG there unchanged and
// reports what it wrote.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

// Default the output where the gate reads it; an argument overrides it so the
// program can be run locally without the sandbox's /output directory.
const target = process.argv[2] ?? "/output/entry.png";

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${readFileSync(target).length} bytes to ${target}`);
