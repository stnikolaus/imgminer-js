#!/usr/bin/env node

import { downloadImages, getImages } from './index';

const args = process.argv.slice(2);

function printHelp() {
  console.log(`
imgminer - Download all images from any URL

Usage:
  imgminer <url> [options]
  imgminer --list <url>    List images without downloading

Options:
  -o, --output <dir>    Output directory (default: current directory)
  -n, --max <number>    Maximum images to download (default: 50)
  -d, --deep            Enable deep scan (parse CSS files)
  -l, --list            List images only, don't download
  -h, --help            Show this help message

Examples:
  imgminer https://example.com
  imgminer https://example.com -o ./downloads
  imgminer https://example.com -n 100 --deep
  imgminer --list https://example.com
`);
}

async function main() {
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }

  let url = '';
  let outputDir = process.cwd();
  let maxImages = 50;
  let deepScan = false;
  let listOnly = false;

  // Parse arguments
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '-o' || arg === '--output') {
      outputDir = args[++i] || process.cwd();
    } else if (arg === '-n' || arg === '--max') {
      maxImages = parseInt(args[++i], 10) || 50;
    } else if (arg === '-d' || arg === '--deep') {
      deepScan = true;
    } else if (arg === '-l' || arg === '--list') {
      listOnly = true;
    } else if (!arg.startsWith('-')) {
      url = arg;
    }
  }

  if (!url) {
    console.error('Error: URL is required');
    printHelp();
    process.exit(1);
  }

  try {
    if (listOnly) {
      console.log(`Scanning ${url} for images...`);
      const result = await getImages(url, { maxImages, deepScan });

      console.log(`\nFound ${result.totalImages} images:\n`);
      result.images.forEach((img, i) => {
        console.log(`${i + 1}. ${img.filename}`);
        console.log(`   ${img.url}\n`);
      });

      if (result.errors.length > 0) {
        console.log('\nWarnings:');
        result.errors.forEach(err => console.log(`  - ${err}`));
      }
    } else {
      console.log(`Downloading images from ${url}...`);

      const result = await downloadImages(url, {
        maxImages,
        deepScan,
        outputDir,
        onProgress: (progress) => {
          process.stdout.write(`\r[${progress.percentage}%] Downloading: ${progress.current}`.padEnd(80));
        },
      });

      console.log('\n');

      if (result.downloadedCount > 0) {
        console.log(`Downloaded ${result.downloadedCount} images`);
        console.log(`Saved to: ${result.zipPath}`);
        console.log(`Total size: ${(result.totalSize / 1024 / 1024).toFixed(2)} MB`);
      } else {
        console.log('No images were downloaded.');
        if (result.errors.length > 0) {
          console.log('\nErrors:');
          result.errors.forEach(err => console.log(`  - ${err}`));
        }
      }
    }
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
}

main();
