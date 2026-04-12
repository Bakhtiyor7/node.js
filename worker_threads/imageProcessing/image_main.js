// image_main.js

// A practical example of using worker threads for image processing in Node.js.

import { Worker } from "worker_threads";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Function to process an image in a worker
function processImageInWorker(imagePath, options) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./image_worker.js", import.meta.url), {
      workerData: {
        imagePath,
        options,
      },
    });

    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
}

// Main function to process multiple images in parallel
async function processImages() {
  const images = [
    { path: "image1.jpg", options: { grayscale: true } },
    { path: "image2.jpg", options: { blur: 5 } },
    { path: "image3.jpg", options: { sharpen: 10 } },
    { path: "image4.jpg", options: { resize: { width: 800, height: 600 } } },
  ];

  console.time("Image processing");

  try {
    // Process all images in parallel
    const results = await Promise.all(
      images.map((img) => processImageInWorker(img.path, img.options)),
    );

    console.log("All images processed successfully");
    console.log("Results:", results);
  } catch (err) {
    console.error("Error processing images:", err);
  }

  console.timeEnd("Image processing");
}

// Note: This is a conceptual example.
// In a real application, you would use an image processing library like sharp or jimp
// and provide actual image files.
// processImages().catch(console.error);
console.log("Image processing example (not actually running)");
