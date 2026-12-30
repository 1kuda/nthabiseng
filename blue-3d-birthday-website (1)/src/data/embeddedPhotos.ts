// Lets Kuda add the photos from the page itself. The finished download is this
// same page with the photos stored inside it, in a JSON <script> tag.

const TAG_ID = "kuda-photos";
export type PhotoMap = Record<string, string>;

function readEmbedded(): PhotoMap {
  try {
    return JSON.parse(document.getElementById(TAG_ID)?.textContent || "{}") as PhotoMap;
  } catch {
    return {};
  }
}

export const embeddedPhotos = readEmbedded();

// Copy of the page before React changes anything
const originalPage = document.documentElement.cloneNode(true) as HTMLElement;

// Shrinks a photo so the page stays quick to load on a phone
export async function preparePhoto(file: File, isScreenshot: boolean): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    // Tall phone screenshot: cut away the editor buttons around the photo
    if (isScreenshot && sh / sw > 1.9) {
      sy = sh * 0.167;
      sh = sh * 0.612;
      sw = sw * 0.885;
    }

    const scale = Math.min(1, 1200 / Math.max(sw, sh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(sw * scale);
    canvas.height = Math.round(sh * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function buildFinishedPage(photos: PhotoMap): string {
  const page = originalPage.cloneNode(true) as HTMLElement;
  page.querySelector(`#${TAG_ID}`)?.remove();
  const tag = document.createElement("script");
  tag.id = TAG_ID;
  tag.type = "application/json";
  tag.textContent = JSON.stringify(photos);
  // First in <head>, so it is there before the app starts
  page.querySelector("head")?.prepend(tag);
  return "<!doctype html>\n" + page.outerHTML;
}

export function downloadFinishedPage(photos: PhotoMap) {
  const url = URL.createObjectURL(new Blob([buildFinishedPage(photos)], { type: "text/html" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "index.html";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
