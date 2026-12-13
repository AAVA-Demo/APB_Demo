(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    return {
      getTransactions: function() {
        return $http.get('/api/transactions').then(function(response) {
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();