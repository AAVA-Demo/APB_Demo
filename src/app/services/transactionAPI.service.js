(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionAPIService', ['$q', function($q) {
      this.fetchTransactions = function(dateRange) {
        const transactions = [];
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        const merchants = ['Restaurant ABC', 'Gas Station XYZ', 'Mall Store', 'Airline Booking', 'Cinema', 'Electric Bill', 'Hospital', 'School Fee', 'Other'];
        for (let i = 0; i < 12; i++) {
          const month = new Date();
          month.setMonth(month.getMonth() - i);
          for (let j = 0; j < 20; j++) {
            const catIndex = Math.floor(Math.random() * categories.length);
            transactions.push({
              transactionId: 't_' + i + '_' + j,
              cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.floor(Math.random() * 5000) + 100,
              merchantName: merchants[catIndex],
              category: categories[catIndex],
              transactionDate: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
              description: 'Transaction at ' + merchants[catIndex]
            });
          }
        }
        return $q.resolve(transactions);
      };
    }]);