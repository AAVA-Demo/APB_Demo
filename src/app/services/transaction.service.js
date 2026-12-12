(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
      this.getCardSpendTrends = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.trends, {
          params: { cardId: cardId }
        })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching spend trends:', error);
            return $q.reject(error);
          });
      };
      this.getTransactionsByCard = function(cardId) {
        return $http.get(baseUrl, {
          params: { cardId: cardId }
        })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card transactions:', error);
            return $q.reject(error);
          });
      };
    }]);
})();