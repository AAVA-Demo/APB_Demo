(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('AnalyticsService', ['$http', '$q', function($http, $q) {
      return {
        getCategorySpending: function() {
          return $http.get('/api/analytics/spending')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching category spending:', error);
              return $q.reject(error);
            });
        },
        getMonthlyTrends: function(months) {
          const params = months ? { months: months } : {};
          return $http.get('/api/analytics/trends', { params: params })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching monthly trends:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();