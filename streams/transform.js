// Real world example of a ttransform stream that parses a CSV file,
// validates the data, and inserts it into a database one row at a time.

import fs from "node:fs";
import { Transform, pipeline } from "node:stream";
import { promisify } from "node:util";

const pipelineAsync = promisify(pipeline); // async/await version of pipeline

// Transform 1 — raw CSV bytes → JS objects
const csvParser = new Transform({
  objectMode: true, // output is objects, not buffers
  leftover: "",

  transform(chunk, encoding, callback) {
    const lines = (this.leftover + chunk.toString()).split("\n");
    this.leftover = lines.pop(); // last line may be incomplete

    for (const line of lines) {
      if (!line.trim()) continue;
      const [name, email, age] = line.split(",");
      this.push({ name, email, age: Number(age) }); // push JS object downstream
    }
    callback();
  },

  flush(callback) {
    if (this.leftover.trim()) {
      const [name, email, age] = this.leftover.split(",");
      this.push({ name, email, age: Number(age) });
    }
    callback();
  },
});

// Transform 2 — validate and filter bad rows
const validator = new Transform({
  objectMode: true,

  transform(row, encoding, callback) {
    const isValid = row.name && row.email.includes("@") && row.age > 0;

    if (isValid) {
      this.push(row); // pass it downstream
    }
    // if invalid — just don't push. row is silently dropped.
    callback();
  },
});

// Writable — insert into DB one row at a time
const dbWriter = new Transform({
  objectMode: true,

  async transform(row, encoding, callback) {
    try {
      await db.query(
        "INSERT INTO users (name, email, age) VALUES ($1, $2, $3)",
        [row.name, row.email, row.age],
      );
      callback();
    } catch (err) {
      callback(err);
    }
  },
});

// Wire it all together — pipeline handles backpressure automatically
async function importCSV(filePath) {
  await pipelineAsync(
    fs.createReadStream(filePath), // source
    csvParser, // Transform 1
    validator, // Transform 2
    dbWriter, // sink
  );
  console.log("import complete");
}

importCSV("./users.csv");
