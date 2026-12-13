(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionDataService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api/transactions';
      this.getTransactions = function(filters) {
        return $http.get(BASE_URL, { params: filters })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();