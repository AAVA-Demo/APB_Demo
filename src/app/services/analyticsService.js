(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('analyticsService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/transactions';
      this.getTransactions = function(filters) {
        let url = API_BASE;
        if (filters) {
          const params = [];
          if (filters.startDate) params.push('startDate=' + filters.startDate);
          if (filters.endDate) params.push('endDate=' + filters.endDate);
          if (params.length > 0) url += '?' + params.join('&');
        }
        return $http.get(url).then(function(response) {
          return response.data.transactions || response.data;
        }).catch(function(error) {
          console.error('Failed to fetch transactions for analytics:', error);
          return $q.reject(error);
        });
      };
    }]);
})();