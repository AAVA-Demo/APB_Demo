(function() {
  'use strict';
  angular.module('multiCardManagement')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getCardTransactions = function(cardId) {
        return $http.get(API_ENDPOINTS.transactions, {params: {cardId: cardId}})
          .then(function(response) {
            if (response.data && Array.isArray(response.data)) {
              return response.data;
            } else {
              return [];
            }
          })
          .catch(function(error) {
            console.warn('Transaction API call failed:', error);
            return [];
          });
      };
    }]);
  TransactionService.$inject = ['$http', '$q', 'API_ENDPOINTS'];
})();