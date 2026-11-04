import type { ImageMetadata } from 'astro';

/**
 * An image served live from another site, hotlinked at runtime.
 *
 * Deliberately NOT routed through astro:assets: authorising the domain in
 * astro.config would make the build download and re-encode a frozen copy,
 * which is exactly what a live image is meant to avoid. The width and height
 * are the file's natural size, so the <img> reserves its box before it loads.
 */
export interface RemoteImage {
  /** Tells it apart from ImageMetadata, which has the same src/width/height shape. */
  remote: true;
  src: string;
  width: number;
  height: number;
}

/** A local astro:assets import, or a live remote image. */
export type AnyImage = ImageMetadata | RemoteImage;

export const isRemote = (image: AnyImage): image is RemoteImage => 'remote' in image;

/**
 * Truplexy's own marketing images, published on truplexy.com. Hotlinked so
 * Zenova's pages show whatever truplexy.com shows today. If truplexy.com
 * changes a file's aspect ratio, update its width and height here.
 */
export const TRUPLEXY_IMAGES = {
  inbox: {
    remote: true,
    src: 'https://truplexy.com/gallery-1-inbox.png',
    width: 2540,
    height: 1520,
    alt: 'Truplexy’s unified inbox: six sample conversations from website chat, WhatsApp, Instagram, Telegram, Messenger and email, with an AI summary of the one waiting for the team.',
  },
  handoff: {
    remote: true,
    src: 'https://truplexy.com/gallery-2-handoff.png',
    width: 2540,
    height: 1520,
    alt: 'A sample Truplexy chat: the assistant answers a returns question with its source, then hands a refund request to a billing agent with the full thread attached.',
  },
  ogCard: {
    remote: true,
    src: 'https://truplexy.com/og-card.png',
    width: 1200,
    height: 630,
    alt: 'Truplexy: Every channel. One platform. A human-like AI assistant on every channel, and one platform for your team.',
  },
} as const satisfies Record<string, RemoteImage & { alt: string }>;

/** One picture in a rotating <Slides> set. */
export interface Slide {
  image: AnyImage;
  alt: string;
}

/**
 * Pictures shown in turn in one frame (components/ui/Slides.astro).
 * `background` fills the frame where a slide's ratio differs from the first
 * slide's, so it should match the pictures' own background.
 */
export interface Gallery {
  background?: string;
  slides: Slide[];
}

const slide = ({ alt, ...image }: RemoteImage & { alt: string }): Slide => ({ image, alt });

/** All three, in turn: the inbox first, as the most telling picture of the product. */
export const TRUPLEXY_GALLERY: Gallery = {
  background: '#f6f3ee',
  slides: [slide(TRUPLEXY_IMAGES.inbox), slide(TRUPLEXY_IMAGES.handoff), slide(TRUPLEXY_IMAGES.ogCard)],
};
