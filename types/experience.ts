type TechIcon = {
  name: string;
  iconUrl: string;
};

type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  periodFull: string;
  location: string;
  locationShort: string;
  isCurrent: boolean;
  logoUrl?: string;
  technologies: TechIcon[];
  highlights: string[];
};

export type { Experience, TechIcon };
