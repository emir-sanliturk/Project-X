/**
 * High-performance In-Memory LRU Cache & Preloader for Avatar & Story Assets
 */
class ImageCacheService {
  private cache: Map<string, string> = new Map();
  private maxCacheSize: number = 80;

  /**
   * Preloads an array of image URLs in background
   */
  public preloadImages(urls: string[]): Promise<void[]> {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise<void>((resolve) => {
            if (!url) {
              resolve();
              return;
            }
            if (this.cache.has(url)) {
              resolve();
              return;
            }
            const img = new Image();
            img.src = url;
            img.onload = () => {
              this.set(url, url);
              resolve();
            };
            img.onerror = () => {
              resolve();
            };
          })
      )
    );
  }

  public get(url: string): string | undefined {
    return this.cache.get(url);
  }

  public set(url: string, dataUrl: string): void {
    if (this.cache.size >= this.maxCacheSize) {
      // Remove oldest entry
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }
    this.cache.set(url, dataUrl);
  }

  public has(url: string): boolean {
    return this.cache.has(url);
  }

  public clear(): void {
    this.cache.clear();
  }
}

export const imageCacheService = new ImageCacheService();
