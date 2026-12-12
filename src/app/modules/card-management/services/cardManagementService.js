(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardManagementService', ['$http', '$q', 'authService', function($http, $q, authService) {
      const API_BASE = '/api';
      this.fetchUserCards = function() {
        return $http.get(API_BASE + '/user/cards').then(function(response) {
          return response.data;
        });
      };
      this.fetchCardDetails = function(cardId) {
        return $http.get(API_BASE + '/cards/' + cardId).then(function(response) {
          return response.data;
        });
      };
      this.fetchCardTransactions = function(cardId) {
        return $http.get(API_BASE + '/cards/' + cardId + '/transactions').then(function(response) {
          const transactions = response.data;
          const monthlySpend = transactions.reduce(function(sum, txn) {
            return sum + txn.amount;
          }, 0);
          const categoryBreakdown = {};
          transactions.forEach(function(txn) {
            if (!categoryBreakdown[txn.category]) {
              categoryBreakdown[txn.category] = 0;
            }
            categoryBreakdown[txn.category] += txn.amount;
          });
          const categoryArray = Object.keys(categoryBreakdown).map(function(key) {
            return { category: key, amount: categoryBreakdown[key] };
          });
          return {
            cardId: cardId,
            monthlySpend: monthlySpend,
            categoryBreakdown: categoryArray,
            transactionCount: transactions.length,
            transactions: transactions
          };
        });
      };
    }]);
})();