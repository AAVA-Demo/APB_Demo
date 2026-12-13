(function() {
  'use strict';
  angular.module('creditCardApp').factory('AnalyticsService', ['$http', function($http) {
    return {
      getTransactionsForAnalytics: function(dateRange) {
        const params = {};
        if (dateRange && dateRange.from) {
          params.from = dateRange.from;
        }
        if (dateRange && dateRange.to) {
          params.to = dateRange.to;
        }
        return $http.get('/api/transactions/analytics', { params: params }).then(function(response) {
          return response.data;
        });
      }
    };
  }]);
})();