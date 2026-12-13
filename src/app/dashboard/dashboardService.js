(function() {
  'use strict';
  angular.module('app.dashboard')
  .service('dashboardService', ['$http', '$q', '$interval', 'authService', 'apiService', function($http, $q, $interval, authService, apiService) {
    const REFRESH_INTERVAL = 60000;
    let refreshTimer = null;
    this.getDashboardData = function(userId) {
      return apiService.get('/api/cards', { userId: userId })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching dashboard data:', error);
          return [];
        });
    };
    this.startAutoRefresh = function(callback) {
      if (refreshTimer) {
        $interval.cancel(refreshTimer);
      }
      refreshTimer = $interval(callback, REFRESH_INTERVAL);
      return refreshTimer;
    };
    this.stopAutoRefresh = function() {
      if (refreshTimer) {
        $interval.cancel(refreshTimer);
        refreshTimer = null;
      }
    };
  }]);
})();