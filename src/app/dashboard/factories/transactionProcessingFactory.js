(function() {
  'use strict';
  angular.module('dashboard.module').factory('transactionProcessingFactory', TransactionProcessingFactory);
  TransactionProcessingFactory.$inject = ['$http', '$q', 'authService'];
  function TransactionProcessingFactory($http, $q, authService) {
    return {
      getMonthlySpend: getMonthlySpend
    };
    function getMonthlySpend() {
      var token = authService.getToken();
      return $http({
        method: 'GET',
        url: '/api/transactions/monthly-spend',
        headers: {'Authorization': 'Bearer ' + token}
      }).then(function(response) {
        return response.data;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();