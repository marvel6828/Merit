/**
 * Admin API helpers — migrated to typed apiClient (#969)
 *
 * All exported functions return `ApiResult<T>` for consistent error handling.
 */

import apiClient, { type ApiResult } from './apiClient';

export interface DashboardMetrics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalCompletions: number;
  completionRate: number;
  averageRating: number;
  totalReviews: number;
  activeLearnersLast30Days: number;
  newUsersLast30Days: number;
  newEnrollmentsLast30Days: number;
  growth: number;
  activeWorkers: number;
  tipVolume: number;
  disputeRate: number;
}

export function fetchDashboardMetrics(params?: {
  startDate?: string;
  endDate?: string;
}): Promise<ApiResult<DashboardMetrics>> {
  return apiClient.get<DashboardMetrics>('/admin/analytics/dashboard', { params });
}
