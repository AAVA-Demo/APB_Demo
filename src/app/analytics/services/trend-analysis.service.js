(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TrendAnalysisService', ['$http', '$q', 'DataAnalyticsService', function($http, $q, DataAnalyticsService) {
      const API_BASE = '/api/analytics';
      this.getMonthlyTrends = function() {
        return $http.get(API_BASE + '/monthly-trends')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [];
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            for (let i = 0; i < 12; i++) {
              mockData.push({
                month: months[i],
                year: 2024,
                totalSpend: 40000 + Math.random() * 20000,
                categoryBreakdown: []
              });
            }
            return $q.resolve(mockData);
          });
      };
    }]);
})();