(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const generateMockTransactions = function(count) {
        const transactions = [];
        const now = new Date();
        for (let i = 0; i < count; i++) {
          const date = new Date(now.getFullYear(), now.getMonth(), Math.floor(Math.random() * 28) + 1);
          transactions.push({
            transactionId: 'T' + (1000 + i),
            cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            date: date,
            category: categories[Math.floor(Math.random() * categories.length)],
            merchantName: 'Merchant ' + i,
            description: 'Transaction ' + i
          });
        }
        return transactions;
      };
      const mockTransactions = generateMockTransactions(100);
      return {
        getMonthlyTransactions: function() {
          const now = new Date();
          const currentMonth = mockTransactions.filter(t => {
            const tDate = new Date(t.date);
            return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
          });
          return $q.resolve({ data: currentMonth });
        },
        getTransactions: function(dateRange) {
          if (!dateRange || !dateRange.startDate || !dateRange.endDate) {
            return $q.resolve({ data: mockTransactions });
          }
          const start = new Date(dateRange.startDate);
          const end = new Date(dateRange.endDate);
          const filtered = mockTransactions.filter(t => {
            const tDate = new Date(t.date);
            return tDate >= start && tDate <= end;
          });
          return $q.resolve({ data: filtered });
        },
        getCardTransactions: function(cardId) {
          const filtered = mockTransactions.filter(t => t.cardId === cardId);
          return $q.resolve({ data: filtered });
        }
      };
    }]);
})();