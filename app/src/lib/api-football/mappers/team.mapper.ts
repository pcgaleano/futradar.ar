import type { ApiTeamResponse } from '../types';
import type { TeamDTO } from '@/lib/dto/team';
import { toSlug } from '@/lib/slugs';

export function mapTeam(raw: ApiTeamResponse, hasPage = false): TeamDTO {
  return {
    id: raw.team.id,
    name: raw.team.name,
    nameEs: raw.team.name,  // API-Football devuelve en inglés; se puede override manual
    shortName: raw.team.code,
    slug: toSlug(raw.team.name),
    logoUrl: raw.team.logo || null,
    venueId: raw.venue.id,
    venueName: raw.venue.name,
    venueCapacity: raw.venue.capacity,
    city: raw.venue.city,
    founded: raw.team.founded,
    hasPage,
  };
}
