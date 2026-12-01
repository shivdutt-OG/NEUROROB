const https = require('https');
const fs = require('fs');

const downloadAndEncode = (url) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      const data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => {
        const buffer = Buffer.concat(data);
        resolve(buffer.toString('base64'));
      });
    }).on('error', reject);
  });
};

(async () => {
  try {
    const regularUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-Regular.ttf';
    const boldUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-Bold.ttf';
    
    console.log('Downloading regular...');
    const regularB64 = await downloadAndEncode(regularUrl);
    console.log('Downloading bold...');
    const boldB64 = await downloadAndEncode(boldUrl);
    
    const content = `export const poppinsRegular = '${regularB64}';\nexport const poppinsBold = '${boldB64}';\n`;
    fs.writeFileSync('src/utils/fonts.js', content);
    console.log('Fonts saved to src/utils/fonts.js');
  } catch (err) {
    console.error(err);
  }
})();
