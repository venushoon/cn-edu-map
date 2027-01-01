/**
 * The published data as the server reads it, loaded from the active profile's
 * public directory. For server pages/routes only: in the browser the app fetches
 * the same files over HTTP.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import type { GradesFile, SchoolHistoryFile } from "../history/types";
import type { Manifest, SeriesFile } from "../indicators/types";
import { DATA_PUBLIC_DIR, WORLD_PUBLIC_DIR } from "../profiles/paths";
import type { SchoolsFile } from "../schools/types";

function readJson<T>(dir: string, relPath: string): T {
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), dir, relPath);
  return JSON.parse(readFileSync(fullPath, "utf8")) as T;
}

const schoolsFile = readJson<SchoolsFile>(DATA_PUBLIC_DIR, "schools.json");
const gradesFile = readJson<GradesFile>(DATA_PUBLIC_DIR, "grades.json");
const manifestFile = readJson<Manifest>(DATA_PUBLIC_DIR, "manifest.json");
const historyFile = readJson<SchoolHistoryFile>(DATA_PUBLIC_DIR, "school-history.json");
const worldFile = readJson<{
  origin: number[];
  scale: number;
  tops: { code: string; v: number[]; rings: number[] }[];
  labels: Record<string, number[]>;
}>(WORLD_PUBLIC_DIR, "world.json");

export const SCHOOLS = schoolsFile.schools;
export const PLACES = schoolsFile.source.location;
export const HISTORY = historyFile;
export const GRADES = gradesFile;
export const MANIFEST = manifestFile;
export const SERIES = {
  students: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/students_total.json"),
  schoolCount: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/schools_total.json"),
  classes: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/classes_total.json"),
  perClass: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/students_per_class.json"),
  teachers: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/teachers_total.json"),
  perTeacher: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/students_per_teacher.json"),
  smallSchools: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/small_schools.json"),
  withoutEntrants: readJson<SeriesFile>(DATA_PUBLIC_DIR, "series/zero_entrant_schools.json"),
} satisfies Record<string, SeriesFile>;
/** The borders that the city scene draws, as whole numbers around `origin`. */
export const BORDERS = worldFile;
