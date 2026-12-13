(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('transactionService', ['$http', '$q', 'authService', function($http, $q, authService) {
      var self = this;
      var API_BASE = '/api';
      
      self.getCardSpending = function(cardId) {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        
        $http({
          method: 'GET',
          url: API_BASE + '/cards/' + cardId + '/spending',
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockSpending(cardId));
        })
        .catch(function(error) {
          deferred.resolve(self.getMockSpending(cardId));
        });
        
        return deferred.promise;
      };
      
      self.getCardTransactions = function(cardId) {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        
        $http({
          method: 'GET',
          url: API_BASE + '/cards/' + cardId + '/transactions',
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockTransactions(cardId));
        })
        .catch(function(error) {
          deferred.resolve(self.getMockTransactions(cardId));
        });
        
        return deferred.promise;
      };
      
      self.getMockSpending = function(cardId) {
        return {
          cardId: cardId,
          monthlySpend: Math.floor(Math.random() * 20000) + 5000,
          totalTransactions: Math.floor(Math.random() * 50) + 10,
          topCategory: 'Food & Dining',
          lastTransactionDate: new Date()
        };
      };
      
      self.getMockTransactions = function(cardId) {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment'];
        var merchants = ['Restaurant', 'Gas Station', 'Store', 'Hotel', 'Cinema'];
        var transactions = [];
        
        for (var i = 0; i < 20; i++) {
          var date = new Date();
          date.setDate(date.getDate() - i);
          var catIndex = Math.floor(Math.random() * categories.length);
          transactions.push({
            transactionId: 'txn' + cardId + '_' + i,
            cardId: cardId,
            amount: Math.floor(Math.random() * 5000) + 100,
            merchant: merchants[catIndex],
            category: categories[catIndex],
            transactionDate: date,
            description: 'Transaction at ' + merchants[catIndex]
          });
        }
        return transactions;
      };
    }]);
})();