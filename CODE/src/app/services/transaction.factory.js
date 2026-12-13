(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$http', '$q', function($http, $q) {
    return {
      getTransactions: function(limit) {
        var url = '/api/transactions';
        if (limit) {
          url += '?limit=' + limit;
        }
        return $http.get(url).then(function(response) {
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();