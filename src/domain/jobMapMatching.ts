export interface MapFilterableJob {
  id: string;
  title: string;
  company: string;
  neighborhood: string;
  area: string;
  modality: string;
  contractType: string;
  description: string;
  lat: number;
  lng: number;
  salaryNumeric: number;
  recommendedCourses: { title: string }[];
}

export type JobSortBy = 'PROXIMIDADE' | 'SALARIO' | 'RECENTE';

export interface JobMapFilterCriteria {
  searchQuery: string;
  selectedModality: string;
  selectedContract: string;
  selectedArea: string;
  maxDistanceKm: number;
  sortBy: JobSortBy;
  excludedContractTypes?: string[];
}

export function computeJobDistancesMap<T extends Pick<MapFilterableJob, 'id' | 'lat' | 'lng'>>(
  jobs: T[],
  refCoords: [number, number],
  calculateDistance: (lat1: number, lng1: number, lat2: number, lng2: number) => number
): Record<string, number> {
  const map: Record<string, number> = {};
  jobs.forEach((job) => {
    map[job.id] = calculateDistance(refCoords[0], refCoords[1], job.lat, job.lng);
  });
  return map;
}

export function filterAndSortJobOpportunities<T extends MapFilterableJob>(
  jobs: T[],
  distancesMap: Record<string, number>,
  criteria: JobMapFilterCriteria
): T[] {
  const query = criteria.searchQuery.trim().toLowerCase();

  return jobs
    .filter((job) => {
      if (query) {
        const matchesTitle = job.title.toLowerCase().includes(query);
        const matchesCompany = job.company.toLowerCase().includes(query);
        const matchesNeighborhood = job.neighborhood.toLowerCase().includes(query);
        const matchesArea = job.area.toLowerCase().includes(query);
        const matchesDesc = job.description.toLowerCase().includes(query);
        const matchesCourses = job.recommendedCourses.some((c) =>
          c.title.toLowerCase().includes(query)
        );

        if (
          !matchesTitle &&
          !matchesCompany &&
          !matchesNeighborhood &&
          !matchesArea &&
          !matchesDesc &&
          !matchesCourses
        ) {
          return false;
        }
      }

      if (criteria.selectedModality !== 'TODAS' && job.modality !== criteria.selectedModality) {
        return false;
      }

      if (criteria.excludedContractTypes?.includes(job.contractType)) {
        return false;
      }

      if (criteria.selectedContract !== 'TODOS' && job.contractType !== criteria.selectedContract) {
        return false;
      }

      if (criteria.selectedArea !== 'TODAS' && job.area !== criteria.selectedArea) {
        return false;
      }

      if (criteria.maxDistanceKm > 0) {
        const dist = distancesMap[job.id] || 0;
        if (dist > criteria.maxDistanceKm) {
          return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      if (criteria.sortBy === 'PROXIMIDADE') {
        const distA = distancesMap[a.id] ?? 999;
        const distB = distancesMap[b.id] ?? 999;
        return distA - distB;
      }
      if (criteria.sortBy === 'SALARIO') {
        return b.salaryNumeric - a.salaryNumeric;
      }
      return 0;
    });
}
