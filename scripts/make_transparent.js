const Jimp = require('jimp');

async function processImage() {
  try {
    console.log("Loading image...");
    const image = await Jimp.read('../public/logo-final.png');
    
    console.log("Processing image...");
    // Iterate through all pixels and make white/near-white pixels transparent
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      
      // If pixel is very close to white, make it transparent
      if (red > 240 && green > 240 && blue > 240) {
        this.bitmap.data[idx + 3] = 0; // Alpha channel to 0
      }
    });

    console.log("Saving transparent image...");
    await image.writeAsync('../public/logo-transparent-final.png');
    console.log("Done!");
  } catch (error) {
    console.error("Error:", error);
  }
}

processImage();