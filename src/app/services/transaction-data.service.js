(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', function($http, $q) {
    this.getTransactions = function() {
      return $http.get('/api/transactions').then(function(response) {
        return response.data || [];
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();