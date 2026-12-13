(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/analytics';
      this.getSpendingAnalytics = function(userId, dateRange) {
        const params = {
          userId: userId,
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        };
        return $http.get(API_BASE + '/spending', { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching spending analytics:', error);
            return $q.reject(error);
          });
      };
    }]);
  AnalyticsService.$inject = ['$http', '$q'];
})();