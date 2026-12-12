(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionHistoryService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      this.getCardTransactions = function(cardId) {
        return $http.get(API_ENDPOINTS.transactions + '?cardId=' + cardId)
          .then(function(response) {
            return response.data.transactions || [];
          })
          .catch(function() {
            return $q.resolve([]);
          });
      };
    }]);
})();