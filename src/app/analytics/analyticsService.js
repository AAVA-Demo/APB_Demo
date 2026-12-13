(function() {
  'use strict';
  angular.module('app.analytics')
  .service('analyticsService', ['$http', '$q', 'authService', 'apiService', function($http, $q, authService, apiService) {
    const cache = { data: null, timestamp: null };
    const CACHE_DURATION = 300000;
    this.getTransactionData = function(userId, dateRange) {
      const now = Date.now();
      if (cache.data && cache.timestamp && (now - cache.timestamp) < CACHE_DURATION) {
        return $q.resolve(cache.data);
      }
      return apiService.get('/api/transactions', { userId: userId, range: '12months' })
        .then(function(response) {
          cache.data = response.data.transactions || [];
          cache.timestamp = now;
          return cache.data;
        })
        .catch(function(error) {
          console.error('Error fetching transaction data:', error);
          return [];
        });
    };
    this.getKPIData = function(userId) {
      return apiService.get('/api/kpi', { userId: userId })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching KPI data:', error);
          return {};
        });
    };
    this.invalidateCache = function() {
      cache.data = null;
      cache.timestamp = null;
    };
  }]);
})();