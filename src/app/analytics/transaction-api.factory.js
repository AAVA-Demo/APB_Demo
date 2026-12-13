(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('TransactionApiFactory', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      return {
        fetchTransactions: function(dateRange) {
          let url = API_BASE + '/transactions';
          const params = [];
          if (dateRange.from) params.push('from=' + dateRange.from);
          if (dateRange.to) params.push('to=' + dateRange.to);
          if (params.length > 0) url += '?' + params.join('&');
          return $http.get(url)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              return $q.reject(error);
            });
        }
      };
    }]);
})();