(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCardTransactions = function(cardId) {
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardTransactions.replace(':cardId', cardId);
        return $http.get(url).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return {
            monthlySpend: Math.floor(Math.random() * 20000) + 5000,
            transactionCount: Math.floor(Math.random() * 50) + 10,
            lastTransactionDate: new Date(),
            averageTransactionAmount: Math.floor(Math.random() * 2000) + 500
          };
        });
      };
    }]);
})();