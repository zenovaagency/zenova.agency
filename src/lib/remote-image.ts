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
  ogCard: {
    remote: true,
    // The same address as truplexy.com's own og:image tag, version included, so
    // apps that kept the older card under the plain address fetch this one.
    src: 'https://truplexy.com/og-card.png?v=2',
    width: 1200,
    height: 630,
    alt: 'Truplexy: Support your customers 24/7. A human-like AI assistant on every channel, and one platform for your team, beside a sample chat.',
  },
} as const satisfies Record<string, RemoteImage & { alt: string }>;

/**
 * Qrafe's own product pictures, published on qrafe.com and hotlinked for the
 * same reason. Its social card is black text on white, which disappears on a
 * white card, so the home page shows the product itself: the manager's floor
 * screen with a guest's phone order in front of it.
 */
export const QRAFE_IMAGES = {
  floor: {
    remote: true,
    src: 'https://qrafe.com/landing/hero-floor-1440.webp',
    width: 1440,
    height: 900,
    alt: 'Qrafe’s floor screen for a sample restaurant, showing which tables are seated, and in front of it a guest’s phone with their order.',
  },
  /** Decorative: the floor picture's alt text describes the pair. */
  order: {
    remote: true,
    src: 'https://qrafe.com/landing/hero-order.webp',
    width: 780,
    height: 1600,
  },
} as const satisfies Record<string, RemoteImage & { alt?: string }>;

/** One picture with its alt text, on its own or in a rotating <Slides> set. */
export interface Slide {
  image: AnyImage;
  alt: string;
}

/**
 * Pictures shown in turn in one frame (components/ui/Slides.astro).
 * `background` fills the frame around a slide wider than the frame, so it
 * should match the pictures' own background.
 */
export interface Gallery {
  background?: string;
  slides: Slide[];
}

const slide = ({ alt, ...image }: RemoteImage & { alt: string }): Slide => ({ image, alt });

/**
 * A product's picture on its home page card (components/home/FeaturedProduct.astro).
 * `phone` is an optional phone screen, laid over the right of the picture; the
 * alt text covers both.
 */
export interface Cover extends Slide {
  phone?: AnyImage;
}

/** Truplexy's social card. */
export const TRUPLEXY_COVER: Cover = slide(TRUPLEXY_IMAGES.ogCard);
/** Qrafe's floor screen, with the guest's phone in front. */
export const QRAFE_COVER: Cover = { ...slide(QRAFE_IMAGES.floor), phone: QRAFE_IMAGES.order };

/** One sharp still for the large frame on /project/truplexy. With a single slide, <Slides> does not rotate. */
export const TRUPLEXY_SHOWCASE: Gallery = {
  background: '#f6f3ee',
  slides: [slide(TRUPLEXY_IMAGES.inbox)],
};
