const sharp = require('sharp');

async function processImage() {
  try {
    const { data, info } = await sharp('public/logo-final.png')
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // If it's a white or near-white background, make it transparent
      if (r > 240 && g > 240 && b > 240) {
        data[i + 3] = 0; // set alpha to 0
      }
    }

    await sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4
      }
    }).toFile('public/logo-final-transparent.png');
    
    console.log("Successfully created transparent logo using sharp.");
  } catch(e) {
    console.error("Error creating transparent logo:", e);
  }
}

processImage();
