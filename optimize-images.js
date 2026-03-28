const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public', 'assets');
const outputDir = path.join(__dirname, 'public', 'assets-optimized');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Get all image files
const imageFiles = fs.readdirSync(inputDir).filter(file =>
    /\.(jpg|jpeg|png)$/i.test(file)
);

console.log(`Found ${imageFiles.length} images to optimize...`);

// Optimize each image
Promise.all(
    imageFiles.map(async (file) => {
        const inputPath = path.join(inputDir, file);
        const outputPath = path.join(outputDir, file.replace(/\.(jpg|jpeg|png)$/i, '.webp'));

        const stats = fs.statSync(inputPath);
        const originalSize = (stats.size / 1024 / 1024).toFixed(2);

        try {
            await sharp(inputPath)
                .resize(1920, 1080, {
                    fit: 'inside',
                    withoutEnlargement: true
                })
                .webp({
                    quality: 80,
                    effort: 6
                })
                .toFile(outputPath);

            const newStats = fs.statSync(outputPath);
            const newSize = (newStats.size / 1024 / 1024).toFixed(2);
            const savings = ((1 - newStats.size / stats.size) * 100).toFixed(1);

            console.log(`✓ ${file}: ${originalSize}MB → ${newSize}MB (${savings}% smaller)`);
        } catch (error) {
            console.error(`✗ Error processing ${file}:`, error.message);
        }
    })
).then(() => {
    console.log('\n✅ All images optimized!');
    console.log(`📁 Optimized images saved to: ${outputDir}`);
    console.log('\n🔄 Next step: Copy optimized images back to public/assets');
});
