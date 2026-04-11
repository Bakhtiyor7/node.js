import cluster from "cluster";
import http from "http";
import os from "os";
const numCPUs = os.cpus().length;

if (cluster.isMaster) {
  // This is the master process

  console.log(`Master ${process.pid} is running`);

  // Fork workers for each CPU core
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Listen for worker exits
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    // You can fork a new worker to replace the dead one
    console.log("Forking a new worker...");
    cluster.fork();
  });
} else {
  // This is a worker process

  // Create an HTTP server
  http
    .createServer((req, res) => {
      res.writeHead(200);
      res.end(`Hello from Worker ${process.pid}\n`);

      // Simulate CPU work
      let i = 1e7;
      while (i > 0) {
        i--;
      }
    })
    .listen(8000);

  console.log(`Worker ${process.pid} started`);
}
