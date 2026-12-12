(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionApiFactory', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const merchants = {
        'Food & Dining': ['Restaurant ABC', 'Cafe XYZ', 'Food Court', 'Pizza Place'],
        'Fuel': ['Gas Station A', 'Petrol Pump B', 'Fuel Stop'],
        'Shopping': ['Mall Store', 'Online Shop', 'Retail Store'],
        'Travel': ['Airline', 'Hotel Booking', 'Taxi Service'],
        'Entertainment': ['Movie Theater', 'Concert Hall', 'Gaming'],
        'Utilities': ['Electric Bill', 'Water Bill', 'Internet'],
        'Healthcare': ['Hospital', 'Pharmacy', 'Clinic'],
        'Education': ['University', 'Online Course', 'Bookstore'],
        'Miscellaneous': ['Other Store', 'Service Provider']
      };
      function generateMockTransactions() {
        const transactions = [];
        const now = new Date();
        for (let i = 0; i < 120; i++) {
          const category = categories[Math.floor(Math.random() * categories.length)];
          const merchantList = merchants[category];
          const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
          const daysAgo = Math.floor(Math.random() * 180);
          const date = new Date(now);
          date.setDate(date.getDate() - daysAgo);
          const cardIds = ['card-001', 'card-002', 'card-003'];
          transactions.push({
            transactionId: 'txn-' + (i + 1),
            cardId: cardIds[Math.floor(Math.random() * cardIds.length)],
            amount: Math.floor(Math.random() * 5000) + 100,
            date: date,
            merchant: merchant,
            category: category
          });
        }
        return transactions;
      }
      const mockTransactions = generateMockTransactions();
      return {
        getTransactions: function(cardId) {
          const deferred = $q.defer();
          setTimeout(function() {
            let filtered = angular.copy(mockTransactions);
            if (cardId) {
              filtered = filtered.filter(t => t.cardId === cardId);
            }
            deferred.resolve(filtered);
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();