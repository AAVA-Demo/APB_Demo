(function() {
  'use strict';
  angular.module('analytics.module').factory('transactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q', 'authService'];
  function TransactionDataFactory($http, $q, authService) {
    return {
      getTransactions: getTransactions
    };
    function getTransactions(dateRange) {
      var token = authService.getToken();
      var params = {};
      if (dateRange && dateRange.from) params.from = dateRange.from;
      if (dateRange && dateRange.to) params.to = dateRange.to;
      return $http({
        method: 'GET',
        url: '/api/transactions',
        params: params,
        headers: {'Authorization': 'Bearer ' + token}
      }).then(function(response) {
        return response.data;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();