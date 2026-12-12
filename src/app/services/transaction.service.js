(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', 'API_CONFIG', TransactionService]);
  function TransactionService($http, API_CONFIG) {
    var self = this;
    self.getMonthlySummary = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactionsSummary).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching monthly summary:', error);
        return { totalSpend: 0, transactionCount: 0, period: 'current' };
      });
    };
    self.getCardTransactions = function(cardId) {
      var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardTransactions.replace(':cardId', cardId);
      return $http.get(url).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching card transactions:', error);
        return [];
      });
    };
  }
})();