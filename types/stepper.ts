import type { MediumProps } from './support';

export type ProjectLevelName = 'Basic' | 'Medium' | 'High';

export enum LevelEnum {
  Basic = 'Basic',
  Medium = 'Medium',
  High = 'High',
}

export interface Levels {
  id: number;
  name: LevelEnum;
}

export interface Images {
  id: number;
  url: string;
  alt?: string;
}

export interface ProjectLink {
  link: string;
  live: string;
  preview: string;
}

export interface Timeline {
  title: string;
  description: string;
  longDescription?: string;
  dateStart: Date;
  dateEnd: Date;
  role?: string;
  company?: string;
  locationType?: string;
  level?: Levels;
  tech?: Array<string>;
  images?: Array<Images>;
}

export interface ProjectData {
  slug: string;
  picture?: string;
  title: string;
  tagline?: string;
  category?: string;
  featured?: boolean;
  dateStart: Date;
  dateEnd: Date;
  description: string;
  longDescription?: string;
  highlights?: Array<string>;
  links?: Array<ProjectLink>;
  images?: Array<Images>;
  linkYt?: string;
  level?: Levels;
  coreTech?: Array<string>;
  tech?: Array<string>;
  MediumProps?: MediumProps[];
}

export type WorkViewMode = 'grid' | 'timeline';
export type WorkSortOption = 'most-recent' | 'most-complex' | 'oldest';
export type WorkLevelFilter = 'all' | ProjectLevelName;

export interface icons {
  name?: string;
  style?: string;
}

export interface buttonIcons {
  icons?: Array<icons>;
}
