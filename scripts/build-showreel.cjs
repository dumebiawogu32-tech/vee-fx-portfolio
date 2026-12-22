// Builds public/work/showreel.mp4 from the five originals (read only; never modified),
// cut to the beat of the music track. Run from the project root: node scripts/build-showreel.cjs
const { execFileSync } = require('child_process');
const W = 'public/work/';
// Yakata and Ninja are read from the untouched originals in UPLOADS (the site serves web copies)
const Y = 'UPLOADS/AI VIDEO WORK/YAKATA/YAKATA TV ADS 6.mp4', N = 'UPLOADS/AI VIDEO WORK/SHARK NINJA PRODUCT AD/Ninja vid 1_fnal.mp4',
      F = W + 'naija-shopping-festival-ad.mp4', M = W + 'mikano-video-ad.mp4', I = W + 'itec-video-ad.mp4';

// Music: "Bad Influences" by Infraction (No Copyright Music), 126 BPM.
const MUSIC = 'UPLOADS/MUSIC/Bad Influences.mp4';
const BEAT = 60 / 126;
const MUSIC_START = 15.76 - 16 * BEAT; // 16 beats of build, then the drop lands on shot 4
const FPS = 30;

// [file, in-point s, length in beats]
const shots = [
  // build (16 beats)
  [Y, 0.2, 6],   // Yakata billboard
  [I, 0.2, 5],   // iTEC microwave in the kitchen (vertical)
  [F, 2.2, 5],   // tree, festive jumper
  // drop (60 beats)
  [M, 10.0, 4],  // lightning grille — on the drop
  [N, 4.0, 4],   // LED face mask
  [Y, 4.2, 4],   // delivery at the door
  [N, 19.6, 4],  // Ninja juicer pour
  [M, 17.6, 4],  // Maxus lights
  [F, 18.7, 4],  // appliances on the pink set
  [Y, 17.4, 4],  // friends shopping on the laptop
  [M, 24.5, 2],  // yellow vehicle
  [I, 5.0, 2],   // iTEC dials
  [N, 23.8, 4],  // coffee machine
  [F, 35.6, 4],  // unboxing the Konga order
  [N, 7.0, 4],   // hair styler
  [Y, 21.3, 4],  // livestream host
  [I, 7.1, 6],   // door opens on the roast chicken
  [F, 46.6, 6],  // the hug
];
const END = 3.6; // end card

// cut points snapped to whole frames so the edit never drifts off the beat
let beats = 0;
const lens = shots.map(([, , b]) => {
  const a = Math.round(beats * BEAT * FPS);
  beats += b;
  return (Math.round(beats * BEAT * FPS) - a) / FPS;
});
const total = lens.reduce((s, x) => s + x, 0) + END;

const args = ['-y', '-v', 'error'];
shots.forEach(([f, ss], k) => args.push('-ss', String(ss), '-t', lens[k].toFixed(4), '-i', f));
const e = shots.length;
args.push('-loop', '1', '-t', String(END), '-i', 'public/cover/portfolio-cover-2026.png');
args.push('-ss', MUSIC_START.toFixed(3), '-t', total.toFixed(3), '-i', MUSIC);

const fc = [];
const V = `fps=${FPS},setsar=1,format=yuv420p`;
shots.forEach(([f], k) => {
  const d = lens[k].toFixed(4);
  if (f === I) {
    // vertical: sharp frame centred over a blurred, darkened copy of itself
    fc.push(`[${k}:v]split[a${k}][b${k}]`);
    fc.push(`[a${k}]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:2,eq=brightness=-0.18[bg${k}]`);
    fc.push(`[b${k}]scale=-2:1080[fg${k}]`);
    fc.push(`[bg${k}][fg${k}]overlay=(W-w)/2:0,${V},trim=duration=${d}[v${k}]`);
  } else {
    fc.push(`[${k}:v]scale=1920:1080:flags=lanczos,${V},trim=duration=${d}[v${k}]`);
  }
});
fc.push(`color=c=0xf4f0ee:s=1920x1080:r=${FPS}:d=${END}[pap]`);
fc.push(`[${e}:v]scale=-2:960,fps=${FPS}[cov]`);
fc.push(`[pap][cov]overlay=(W-w)/2:(H-h)/2:shortest=1,setsar=1,format=yuv420p,fade=t=in:d=0.5:color=0xf4f0ee[vE]`);
fc.push(shots.map((_, k) => `[v${k}]`).join('') + `[vE]concat=n=${e + 1}:v=1:a=0[vc]`);
fc.push(`[vc]fade=t=in:d=0.5[vo]`);
// music only: gentle fade in, fade out across the end card, levelled for the web
fc.push(`[${e + 1}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.6,afade=t=out:st=${(total - 2.6).toFixed(2)}:d=2.6,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[ao]`);

args.push('-filter_complex', fc.join(';'), '-map', '[vo]', '-map', '[ao]', '-t', total.toFixed(3),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', W + 'showreel.mp4');
execFileSync('ffmpeg', args, { stdio: 'inherit' });
console.log('shots', e, 'total', total.toFixed(2), 's; drop at', (16 * BEAT).toFixed(2), 's');
