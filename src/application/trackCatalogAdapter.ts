import { JOB_OPPORTUNITIES } from '@/data/jobsData';
import { TrackOpportunityRef } from '@/domain/trackJourney';

export const TRACK_OPPORTUNITY_REFS: TrackOpportunityRef[] = JOB_OPPORTUNITIES.map((job) => ({
  id: job.id,
  title: job.title,
  company: job.company,
  neighborhood: job.neighborhood,
  area: job.area,
  contractType: job.contractType,
  salary: job.salary,
  recommendedCourseIds: job.recommendedCourses.map((c) => c.id),
}));
