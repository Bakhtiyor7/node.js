import { Writable } from "node:stream";
import { once } from "events";

class MyStream extends Writable {
  constructor() {
    super({ highWaterMark: 10 /* 10 bytes */ });
  }
  _write(data, encode, cb) {
    process.stdout.write(data.toString().toUpperCase() + "\n", cb);
  }
}

async function main() {
  const stream = new MyStream();

  for (let i = 0; i < 10; i++) {
    const waitDrain = !stream.write("hello");

    if (waitDrain) {
      console.log(">> wait drain");
      await once(stream, "drain");
    }
  }

  stream.end("world");
}

// Call the async function
main().catch(console.error);
