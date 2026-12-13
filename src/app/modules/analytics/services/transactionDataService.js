(function() {
  'use strict';
  angular.module('analyticsModule').factory('transactionDataService', ['$http', '$q', function($http, $q) {
    return {
      getTransactionHistory: function() {
        return $http.get('https://api.creditcard.demo/api/transactions').then(function(response) {
          return response.data || [];
        }).catch(function() {
          return [];
        });
      }
    };
  }]);
})();