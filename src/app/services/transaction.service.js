(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      const API_BASE = 'https://api.example.com';
      this.getTransactionSummary = function(userId) {
        return $http.get(API_BASE + '/api/transactions/summary', { params: { userId: userId } })
          .then(response => response.data)
          .catch(() => ({
            currentMonthSpend: 45000,
            totalOutstanding: 62000
          }));
      };
      this.fetchTransactions = function(months) {
        return $http.get(API_BASE + '/api/transactions', { params: { months: months } })
          .then(response => response.data)
          .catch(() => {
            const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
            const transactions = [];
            for (let m = 0; m < months; m++) {
              const date = new Date();
              date.setMonth(date.getMonth() - m);
              for (let i = 0; i < 20; i++) {
                transactions.push({
                  transactionId: 'txn-' + m + '-' + i,
                  cardId: 'card-00' + (Math.floor(Math.random() * 5) + 1),
                  amount: Math.floor(Math.random() * 5000) + 100,
                  category: categories[Math.floor(Math.random() * categories.length)],
                  date: new Date(date.getFullYear(), date.getMonth(), Math.floor(Math.random() * 28) + 1),
                  merchant: 'Merchant ' + i,
                  description: 'Transaction ' + i
                });
              }
            }
            return transactions;
          });
      };
      this.getCardSpendSummary = function(cardId) {
        return $http.get(API_BASE + '/api/cards/' + cardId + '/spend-summary')
          .then(response => response.data)
          .catch(() => ({
            cardId: cardId,
            monthlySpend: Math.floor(Math.random() * 15000) + 5000,
            utilizationPercentage: Math.floor(Math.random() * 60) + 20,
            transactionCount: Math.floor(Math.random() * 50) + 10,
            lastTransactionDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
          }));
      };
    }]);
})();