import fs from 'fs';
import path from 'path';

/**
 * Reads the public subdirectory and returns an array of absolute URLs to images.
 * Useful for automatically loading all packages, testimonials, or recent works.
 */
export function getImagesFromDir(dirName: string): string[] {
  try {
    const dirPath = path.join(process.cwd(), 'public', dirName);
    
    if (!fs.existsSync(dirPath)) {
      console.warn(`Directory not found: ${dirPath}`);
      return [];
    }
    
    const files = fs.readdirSync(dirPath);
    
    return files
      .filter(file => /\.(png|jpe?g|svg|webp|gif)$/i.test(file))
      .map(file => `/${dirName}/${file}`);
  } catch (error) {
    console.error(`Failed to read images from public/${dirName}:`, error);
    return [];
  }
}
