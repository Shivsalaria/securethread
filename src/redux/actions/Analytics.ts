import axios from 'axios';
import { ANALYTICS_API_PATH } from '../services/AllApi';
import { getApiBaseUrl } from '../services/ApiPath';

interface FetchDashboardParams {
  profileId: string;
  days?: number;
}

export default class AnalyticsAction {
  private readonly dashboardPath: string;

  constructor() {
    this.dashboardPath = ANALYTICS_API_PATH.ANALYTICS.GET;
  }

  public fetchDashboardAnalytics({ profileId, days }: FetchDashboardParams) {
    if (!profileId) {
      return Promise.reject(new Error('profileId is required to fetch analytics'));
    }

    const basePath = this.dashboardPath.replace('{profileId}', encodeURIComponent(profileId));
    const query = typeof days === 'number' ? `?days=${days}` : '';
    const url = `${getApiBaseUrl()}${basePath}${query}`;

    return axios.get(url);
  }
}


