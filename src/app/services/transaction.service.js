(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
    this.getCardSpend = function(cardId) {
      return $http.get('/api/transactions/card/' + cardId).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();