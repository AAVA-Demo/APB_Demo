(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('AnalyticsService', ['ApiService', '$q', function(ApiService, $q) {
      return {
        getTransactions: function(period) {
          var endpoint = '/api/transactions';
          if (period) {
            endpoint += '?period=' + period;
          }
          return ApiService.get(endpoint).then(function(response) {
            return response.data;
          }).catch(function(error) {
            console.error('Failed to fetch transactions:', error);
            return $q.reject(error);
          });
        }
      };
    }]);
})();