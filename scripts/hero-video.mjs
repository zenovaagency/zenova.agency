/**
 * Build the home hero's light (slow-network) video sizes and its poster frames
 * from the four masters in public/videos/.
 *
 * The masters are served as they are, and this script never writes to them:
 *   Hero-Desktop-1080p.mp4      2560x1080 (21:9)  landscape screens
 *   Hero-Desktop-2160p.mp4      3840x1620 (21:9)  big or retina landscape screens
 *   Hero-Mobile-1080x1920.mp4   9:16              portrait, 9:16 up to 3:4
 *   Hero-Mobile-1080x2340.mp4   9:19.5            portrait narrower than 9:16
 *
 * It adds:
 *   public/videos/Hero-Desktop-540p-lite.mp4        1280x540  landscape on 3g
 *   public/videos/Hero-Mobile-720x1280-lite.mp4     720x1280  9:16 on 3g
 *   public/videos/Hero-Mobile-720x1560-lite.mp4     720x1560  9:19.5 on 3g
 *   src/assets/hero/hero-poster.jpg                 frame 0, desktop
 *   src/assets/hero/hero-poster-mobile.jpg          frame 0, 9:16
 *   src/assets/hero/hero-poster-mobile-tall.jpg     frame 0, 9:19.5
 *
 * Every output keeps all 320 frames at 30 fps, so the loop stays seamless. No
 * audio track, and faststart, so playback starts before the file has finished
 * downloading. The posters are frame 0, the frame each loop starts on, so the
 * video fading in over its poster shows no jump.
 *
 * Needs ffmpeg on PATH (FFMPEG overrides it).
 * Run: node scripts/hero-video.mjs
 */
import { execFileSync } from 'node:child_process';
import { mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const FFMPEG = process.env.FFMPEG ?? 'ffmpeg';
const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const MASTER = {
  desktop: 'public/videos/Hero-Desktop-2160p.mp4',
  mobile: 'public/videos/Hero-Mobile-1080x1920.mp4',
  tall: 'public/videos/Hero-Mobile-1080x2340.mp4',
};

const ffmpeg = (args) => execFileSync(FFMPEG, ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

/** H.264 High, yuv420p, no audio, moov at the front. */
const encode = (master, out, size, crf) =>
  ffmpeg([
    '-i', at(master),
    '-vf', `scale=${size}:flags=lanczos,format=yuv420p`,
    '-an',
    '-c:v', 'libx264',
    '-preset', 'veryslow',
    '-profile:v', 'high',
    '-crf', String(crf),
    // One keyframe per loop is plenty for a muted background, and keeps the
    // bitrate on the picture rather than on I-frames.
    '-g', '320',
    '-movflags', '+faststart',
    at(out),
  ]);

/**
 * Frame 0 as a high-quality JPEG; astro:assets makes the AVIF/WebP sizes.
 * The videos are BT.709 limited range and a JPEG is always read as BT.601 full
 * range, so the matrix is converted explicitly. Without it the poster's sky
 * and grass come out a shade off and the video visibly shifts as it fades in.
 */
const TO_JPEG = 'scale=in_color_matrix=bt709:in_range=tv:out_color_matrix=bt601:out_range=pc,format=yuvj444p';
const poster = (master, out) => ffmpeg(['-i', at(master), '-vf', TO_JPEG, '-frames:v', '1', '-q:v', '2', at(out)]);

await mkdir(at('src/assets/hero'), { recursive: true });

const jobs = [
  [MASTER.desktop, 'public/videos/Hero-Desktop-540p-lite.mp4', '1280:540', 24],
  [MASTER.mobile, 'public/videos/Hero-Mobile-720x1280-lite.mp4', '720:1280', 26],
  [MASTER.tall, 'public/videos/Hero-Mobile-720x1560-lite.mp4', '720:1560', 26],
];
for (const [master, out, size, crf] of jobs) {
  encode(master, out, size, crf);
  const { size: bytes } = await stat(at(out));
  console.log(`${out}  ${(bytes / 1024 / 1024).toFixed(2)} MB`);
}

poster(MASTER.desktop, 'src/assets/hero/hero-poster.jpg');
poster(MASTER.mobile, 'src/assets/hero/hero-poster-mobile.jpg');
poster(MASTER.tall, 'src/assets/hero/hero-poster-mobile-tall.jpg');
console.log('src/assets/hero/hero-poster.jpg, hero-poster-mobile.jpg, hero-poster-mobile-tall.jpg');
