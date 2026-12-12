(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var vm = this;
      vm.getMonthlySpend = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlySpend)
          .then(function(response) {
            return response.data.totalSpend || 0;
          })
          .catch(function(error) {
            console.error('Error fetching monthly spend:', error);
            return $q.reject(error);
          });
      };
    }]);
})();