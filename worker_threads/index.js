import { Worker } from "worker_threads";

function runWorker(workerData) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./worker.js", { workerData });

    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
}

async function run() {
  try {
    const result = await runWorker("Hello from main thread!");
    console.log("Worker result:", result);
  } catch (err) {
    console.error("Worker error:", err);
  }
}

run().catch((err) => console.error(err));
