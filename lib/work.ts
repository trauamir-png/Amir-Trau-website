import fs from "node:fs";
import path from "node:path";

export type WorkImage = { src: string; alt: string; width: number; height: number };

const WORK_DIR = path.join(process.cwd(), "public", "images", "work");

// Gallery order. Files live in public/images/work; an entry whose file is missing is skipped,
// so the section (and its nav link) disappears when none are present.
const WORK: { file: string; alt: string; width: number; height: number }[] = [
  { file: "01-mvp.jpg", alt: "גרפיקת MVP", width: 1080, height: 1350 },
  { file: "02-player-of-the-match.jpg", alt: "גרפיקת שחקן המשחק", width: 1080, height: 1080 },
  { file: "03-matchday-goalkeeper.jpg", alt: "גרפיקת יום משחק לשוער", width: 1080, height: 1920 },
  { file: "04-full-time.jpg", alt: "גרפיקת סיום משחק", width: 1080, height: 1080 },
  { file: "05-thank-you.jpg", alt: "גרפיקת פרידה משחקנים", width: 1080, height: 1080 },
  { file: "06-player-stats.jpg", alt: "גרפיקת סטטיסטיקת שחקן", width: 1200, height: 1178 },
  { file: "07-matchday-stadium.jpg", alt: "גרפיקת יום משחק באצטדיון", width: 1080, height: 1080 },
  { file: "08-matchday-europe.jpg", alt: "גרפיקת יום משחק אירופי", width: 720, height: 1280 },
  { file: "09-derby-day.jpg", alt: "גרפיקת דרבי", width: 1080, height: 1350 },
  { file: "10-starting-xi.jpg", alt: "גרפיקת הרכב פותח", width: 1080, height: 1350 },
  { file: "11-coach-announcement.jpg", alt: "גרפיקת הכרזה על מאמן", width: 1200, height: 1500 },
  { file: "12-matchday.jpg", alt: "גרפיקת יום משחק", width: 1080, height: 1080 },
];

// How many of the first graphics the home page shows; /work shows them all.
export const HOME_WORK_COUNT = 6;

// Read at build time.
export function getWorkImages(): WorkImage[] {
  return WORK.filter(({ file }) => fs.existsSync(path.join(WORK_DIR, file))).map(
    ({ file, ...rest }) => ({ src: `/images/work/${file}`, ...rest }),
  );
}
