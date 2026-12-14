(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .factory('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getRecentTransactions: getRecentTransactions
      };
      return service;
      function getRecentTransactions(userId) {
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
        var params = [];
        if (userId) {
          params.push('userId=' + userId);
        }
        params.push('period=currentMonth');
        if (params.length > 0) {
          url += '?' + params.join('&');
        }
        return $http.get(url)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      }
    }]);
})();