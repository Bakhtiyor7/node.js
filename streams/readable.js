import { Readable } from "node:stream";

class MyStream extends Readable {
  #count = 0;
  _read(size) {
    setImmediate(() => {
      this.push(":-)");
      if (++this.#count === 5) {
        return this.push(null);
      }
    });
  }
}

// const stream = new MyStream();

// stream.on("data", (chunk) => {
//   console.log(chunk.toString());
// });

// === Advanced control ===

const stream = new MyStream({
  highWaterMark: 1,
});
stream.on("readable", () => {
  console.count(">> readable event");
  let chunk;
  while ((chunk = stream.read()) !== null) {
    console.log(chunk.toString()); // Process the chunk
  }
});
stream.on("end", () => console.log(">> end event"));
