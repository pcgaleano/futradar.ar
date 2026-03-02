export interface TeamDTO {
  id: number;
  name: string;
  nameEs: string;
  shortName: string | null;
  slug: string;
  logoUrl: string | null;
  venueId: number | null;
  venueName: string | null;
  venueCapacity: number | null;
  city: string | null;
  founded: number | null;
  hasPage: boolean;
}

export interface TeamMiniDTO {
  id: number;
  name: string;
  nameEs: string;
  slug: string;
  logoUrl: string | null;
}
