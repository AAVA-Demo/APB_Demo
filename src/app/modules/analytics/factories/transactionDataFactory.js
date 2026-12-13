(function() {
  'use strict';
  angular.module('analyticsModule').factory('TransactionDataFactory', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var API_BASE = 'https://api.creditcard.demo';
    function getHeaders() {
      return {
        'Authorization': 'Bearer ' + AuthFactory.getToken(),
        'Content-Type': 'application/json'
      };
    }
    return {
      fetchTransactions: function(dateRange) {
        var params = '';
        if (dateRange) {
          params = '?startDate=' + dateRange.startDate.toISOString() + '&endDate=' + dateRange.endDate.toISOString();
        }
        return $http.get(API_BASE + '/api/transactions' + params, { headers: getHeaders() }).then(function(response) {
          return response.data.transactions || response.data;
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();