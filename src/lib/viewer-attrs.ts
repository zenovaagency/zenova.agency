import { getImage } from 'astro:assets';
import { isRemote, type AnyImage } from './remote-image';

/**
 * The data attributes that turn an element into an image-viewer trigger
 * (see lib/viewer.ts). Build-time only: a local image is re-encoded once at
 * its natural width, capped at 2000px, so the viewer always gets the sharpest
 * rendition there is. A live remote image is opened as-is, at its own URL.
 */
export async function viewerAttrs(image: AnyImage, alt: string) {
  if (isRemote(image)) {
    return {
      'data-viewer': '',
      'data-viewer-src': image.src,
      'data-viewer-alt': alt,
      'data-viewer-w': String(image.width),
      'data-viewer-h': String(image.height),
    };
  }
  const width = Math.min(image.width, 2000);
  const height = Math.round((image.height / image.width) * width);
  const out = await getImage({ src: image, width, format: 'webp', quality: 86 });
  return {
    'data-viewer': '',
    'data-viewer-src': out.src,
    'data-viewer-alt': alt,
    'data-viewer-w': String(width),
    'data-viewer-h': String(height),
  };
}
