export interface ImageInfo {
  url: string;
  filename: string;
  size: number;
  format: string;
  width?: number;
  height?: number;
}

export interface DownloadProgress {
  total: number;
  downloaded: number;
  current: string;
  percentage: number;
}

export interface ScrapingResult {
  images: ImageInfo[];
  totalImages: number;
  errors: string[];
}

export interface ScrapeOptions {
  /** Maximum number of images to scrape (default: 50) */
  maxImages?: number;
  /** Enable deep scan to parse CSS files for background images (default: false) */
  deepScan?: boolean;
  /** Filter by image formats (default: all supported) */
  formats?: string[];
}

export interface DownloadOptions extends ScrapeOptions {
  /** Output directory for the ZIP file (default: current directory) */
  outputDir?: string;
  /** Custom filename for the ZIP (default: auto-generated) */
  filename?: string;
  /** Callback for download progress */
  onProgress?: (progress: DownloadProgress) => void;
}

export interface DownloadResult {
  /** Path to the created ZIP file */
  zipPath: string;
  /** The ZIP file as a Buffer (if no outputDir specified) */
  zipBuffer?: Buffer;
  /** Total size of all images in bytes */
  totalSize: number;
  /** Number of successfully downloaded images */
  downloadedCount: number;
  /** List of image URLs that were processed */
  images: ImageInfo[];
  /** Any errors encountered during the process */
  errors: string[];
}
