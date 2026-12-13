(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$resource', function($resource) {
    return $resource('/api/transactions', {}, {
      getTransactions: {
        method: 'GET',
        isArray: true,
        interceptor: {
          response: function(response) {
            return response.data || generateMockTransactions();
          }
        }
      },
      getMonthlySpend: {
        method: 'GET',
        url: '/api/transactions/monthly',
        isArray: false,
        interceptor: {
          response: function(response) {
            return response.data || { userId: 'user123', month: '2024-12', totalSpend: 4250.50 };
          }
        }
      },
      getCardSpending: {
        method: 'GET',
        url: '/api/cards/:cardId/spending',
        isArray: false,
        interceptor: {
          response: function(response) {
            return response.data || {
              cardId: 'card1',
              monthlySpend: 1500,
              categoryBreakdown: [
                { category: 'Food & Dining', amount: 450 },
                { category: 'Fuel', amount: 300 },
                { category: 'Shopping', amount: 750 }
              ],
              lastTransactionDate: new Date()
            };
          }
        }
      }
    });
    function generateMockTransactions() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var transactions = [];
      for (var i = 0; i < 120; i++) {
        var date = new Date();
        date.setDate(date.getDate() - i * 3);
        transactions.push({
          transactionId: 'txn' + i,
          cardId: 'card' + (i % 3 + 1),
          amount: Math.random() * 500 + 10,
          category: categories[Math.floor(Math.random() * categories.length)],
          merchant: 'Merchant ' + i,
          date: date.toISOString(),
          description: 'Transaction ' + i
        });
      }
      return transactions;
    }
  }]);
})();