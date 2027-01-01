/** Everything the map knows, in the shape the browser loads it, for the server that answers questions about it. */
import { readFileSync } from "node:fs";
import path from "node:path";

import type { ClosedSchoolsFile } from "../closedSchools/types";
import type { DataBundle } from "../data/types";
import type { IndicatorFile, SeriesFile } from "../indicators/types";
import type { EducationIssuesFile } from "../issues/types";
import { DATA_PUBLIC_DIR } from "../profiles/paths";
import type { SchoolsFile } from "../schools/types";
import { MANIFEST } from "../sheet/data";

export { GRADES, HISTORY } from "../sheet/data";

function readDataJson<T>(relPath: string): T {
  return JSON.parse(readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), DATA_PUBLIC_DIR, relPath), "utf8")) as T;
}

const INDICATOR_FILES = [
  "classes_total",
  "classrooms_per_school",
  "closed_schools",
  "closed_schools_recent",
  "closed_schools_unused",
  "rural_school_share",
  "schools_total",
  "site_area_per_student",
  "small_school_share",
  "small_schools",
  "special_classes",
  "special_students",
  "students_change_5y",
  "students_per_class",
  "students_per_teacher",
  "students_total",
  "teachers_total",
  "zero_entrant_schools",
] as const;

const SERIES_FILES = [
  "classes_total",
  "classrooms_per_school",
  "rural_school_share",
  "schools_total",
  "site_area_per_student",
  "small_school_share",
  "small_schools",
  "special_classes",
  "special_students",
  "students_per_class",
  "students_per_teacher",
  "students_total",
  "teachers_total",
  "zero_entrant_schools",
] as const;

const byId = <File extends { id: string }>(files: File[]): Record<string, File> =>
  Object.fromEntries(files.map((file) => [file.id, file]));
const NOWHERE = { type: "FeatureCollection", features: [] } as const;

export const BUNDLE: DataBundle = {
  // Borders are for drawing.
  regions: { ...NOWHERE, features: [] },
  neighbors: { ...NOWHERE, features: [] },
  charset: "",
  manifest: MANIFEST,
  schools: readDataJson<SchoolsFile>("schools.json"),
  closedSchools: readDataJson<ClosedSchoolsFile>("closed-schools.json"),
  indicators: byId(INDICATOR_FILES.map((id) => readDataJson<IndicatorFile>(`indicators/${id}.json`))),
  series: byId(SERIES_FILES.map((id) => readDataJson<SeriesFile>(`series/${id}.json`))),
};
export const QUESTIONS = readDataJson<EducationIssuesFile>("education-issues.json");
