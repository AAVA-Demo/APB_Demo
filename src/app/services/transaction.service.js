(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', TransactionService);
  TransactionService.$inject = ['$http', '$q'];
  function TransactionService($http, $q) {
    var service = {
      getTransactions: getTransactions
    };
    return service;
    function getTransactions(userId, dateRange) {
      var params = {
        from: dateRange.from.toISOString().split('T')[0],
        to: dateRange.to.toISOString().split('T')[0]
      };
      return $http.get('/api/users/' + userId + '/transactions', { params: params })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();