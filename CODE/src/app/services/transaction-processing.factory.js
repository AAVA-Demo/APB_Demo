(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionProcessingFactory', ['$http', '$q', function($http, $q) {
    return {
      getCardTransactions: function(cardId) {
        return $http.get('/api/transactions?cardId=' + cardId).then(function(response) {
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();