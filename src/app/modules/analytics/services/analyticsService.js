(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('analyticsService', ['$http', '$cacheFactory', 'authService', function($http, $cacheFactory, authService) {
      const API_BASE = '/api';
      const cache = $cacheFactory('analyticsCache');
      this.fetchTransactions = function(dateRange) {
        const cacheKey = 'transactions_' + (dateRange ? dateRange.startDate + '_' + dateRange.endDate : 'all');
        const cachedData = cache.get(cacheKey);
        if (cachedData) {
          return Promise.resolve(cachedData);
        }
        const params = {};
        if (dateRange) {
          params.startDate = dateRange.startDate;
          params.endDate = dateRange.endDate;
        }
        return $http.get(API_BASE + '/transactions', { params: params }).then(function(response) {
          cache.put(cacheKey, response.data);
          return response.data;
        });
      };
      this.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();