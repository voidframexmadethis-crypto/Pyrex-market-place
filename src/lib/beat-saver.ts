/**
 * beat-saver.ts
 * Core utilities for downloading beats, packaging stems, and generating licenses.
 */

export const BeatSaver = {
  /**
   * Triggers a browser download for a specific audio file URL
   */
  downloadAudio: (fileUrl: string, fileName: string) => {
    const a = document.createElement('a');
    a.href = fileUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  },

  /**
   * Generates a custom text-based license and triggers a download
   */
  generateLicense: (buyerName: string, beatTitle: string) => {
    const licenseText = `EXCLUSIVE LICENSE AGREEMENT\nProducer: Pyrex Spinna\nBuyer: ${buyerName}\nAsset: ${beatTitle}\nTerms: Unlimited Commercial Use & Streaming.\nDate: ${new Date().toLocaleDateString()}`;
    const blob = new Blob([licenseText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    // Format filename nicely
    const safeTitle = beatTitle.replace(/\s+/g, '-');
    const safeBuyer = buyerName.replace(/\s+/g, '-');
    a.download = `${safeTitle}-License-${safeBuyer}.txt`;
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /**
   * Simulates the process of fetching and packaging high-res stems
   * In a production environment, this would call your backend/S3 bucket
   */
  unlockAndDownloadStems: async (beatTitle: string): Promise<boolean> => {
    console.log(`Initiating secure stems unlock for: ${beatTitle}`);
    return new Promise((resolve) => {
      // Simulate network request and packaging time
      setTimeout(() => {
        resolve(true);
      }, 1500);
    });
  },

  /**
   * Simulates rendering a 15-second social media clip with a waveform
   */
  exportSocialClip: async (beatTitle: string): Promise<void> => {
    console.log(`Rendering 15s social clip for: ${beatTitle}`);
    return new Promise((resolve) => {
      // Simulate render time
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }
};
