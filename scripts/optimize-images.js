#!/usr/bin/env node

/**
 * Image optimization script
 * Compresses JPG and PNG images in the public folders
 * 
 * To use this script, first install sharp:
 * npm install --save-dev sharp
 * 
 * Then run:
 * node scripts/optimize-images.js
 */

import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PUBLIC_DIR = join(__dirname, '../public');
const API_PUBLIC_DIR = join(__dirname, '../api-server/public');

async function optimizeImages() {
  try {
    // Check if sharp is available
    const sharp = await import('sharp').catch(() => null);
    
    if (!sharp) {
      console.log('⚠️  Sharp not found. Installing sharp...');
      console.log('   Run: npm install --save-dev sharp');
      console.log('   Then run this script again.');
      return;
    }

    const imageExtensions = ['.jpg', '.jpeg', '.png'];
    const directories = [PUBLIC_DIR, API_PUBLIC_DIR];

    for (const dir of directories) {
      try {
        const files = await readdir(dir);
        
        for (const file of files) {
          const ext = extname(file).toLowerCase();
          if (imageExtensions.includes(ext)) {
            const filePath = join(dir, file);
            const stats = await stat(filePath);
            const originalSize = stats.size;
            
            try {
              let optimized;
              
              if (ext === '.png') {
                optimized = await sharp.default(filePath)
                  .png({ quality: 85, compressionLevel: 9 })
                  .toBuffer();
              } else {
                optimized = await sharp.default(filePath)
                  .jpeg({ quality: 85, mozjpeg: true })
                  .toBuffer();
              }
              
              if (optimized.length < originalSize) {
                const { writeFile } = await import('fs/promises');
                await writeFile(filePath, optimized);
                const saved = ((originalSize - optimized.length) / originalSize * 100).toFixed(1);
                console.log(`✓ ${file}: ${(originalSize / 1024).toFixed(1)}KB → ${(optimized.length / 1024).toFixed(1)}KB (saved ${saved}%)`);
              } else {
                console.log(`- ${file}: Already optimized`);
              }
            } catch (error) {
              console.error(`✗ Error optimizing ${file}:`, error.message);
            }
          }
        }
      } catch (error) {
        if (error.code !== 'ENOENT') {
          console.error(`Error reading directory ${dir}:`, error.message);
        }
      }
    }
    
    console.log('\n✅ Image optimization complete!');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

optimizeImages();
