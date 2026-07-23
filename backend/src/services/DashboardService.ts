import { projectRepository } from '../repositories/ProjectRepository';
import { blogRepository } from '../repositories/BlogRepository';
import { messageRepository } from '../repositories/MessageRepository';
import { resumeRepository } from '../repositories/ResumeRepository';
import { analyticsRepository } from '../repositories/AnalyticsRepository';
import { achievementRepository } from '../repositories/AchievementRepository';
import { cacheGet, cacheSet } from '../config/redis';
import { CACHE_KEYS, CACHE_TTL, MESSAGE_STATUS } from '../constants';

export class DashboardService {
  async stats() {
    const cached = await cacheGet(CACHE_KEYS.dashboard);
    if (cached) return cached;

    const [
      projects,
      blogs,
      messages,
      newMessages,
      resumeDownloads,
      achievements,
      latestMessages,
      analytics,
    ] = await Promise.all([
      projectRepository.count(),
      blogRepository.count(),
      messageRepository.count({ isSpam: false }),
      messageRepository.count({ status: MESSAGE_STATUS.NEW, isSpam: false }),
      resumeRepository.totalDownloads(),
      achievementRepository.findAll({}, { order: 1 }),
      messageRepository.latest(5),
      analyticsRepository.overview(30),
    ]);

    const data = {
      counts: {
        projects,
        blogs,
        messages,
        newMessages,
        resumeDownloads: resumeDownloads[0]?.total || 0,
      },
      achievements,
      latestMessages,
      analytics,
    };

    await cacheSet(CACHE_KEYS.dashboard, data, CACHE_TTL.SHORT);
    return data;
  }
}

export const dashboardService = new DashboardService();
