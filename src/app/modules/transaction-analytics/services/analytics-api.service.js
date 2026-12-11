(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('AnalyticsApiService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api';
      this.getAggregatedAnalytics = function(startDate, endDate) {
        return $http.get(API_BASE + '/analytics', {
          params: {
            start: startDate.toISOString(),
            end: endDate.toISOString()
          }
        })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();