(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const factory = {};
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const merchants = {
        'Food & Dining': ['Starbucks', 'McDonalds', 'Olive Garden', 'Chipotle', 'Subway'],
        'Fuel': ['Shell', 'BP', 'Chevron', 'Exxon', 'Mobil'],
        'Shopping': ['Amazon', 'Walmart', 'Target', 'Best Buy', 'Costco'],
        'Travel': ['United Airlines', 'Marriott', 'Hilton', 'Expedia', 'Uber'],
        'Entertainment': ['Netflix', 'Spotify', 'AMC Theaters', 'PlayStation', 'Steam'],
        'Utilities': ['Electric Company', 'Water Utility', 'Internet Provider', 'Gas Company'],
        'Healthcare': ['CVS Pharmacy', 'Walgreens', 'Medical Center', 'Dental Clinic'],
        'Education': ['Coursera', 'Udemy', 'University Bookstore', 'Online Academy'],
        'Miscellaneous': ['Post Office', 'Bank Fee', 'ATM Withdrawal', 'Other']
      };
      function generateMockTransactions(cardIds, monthsBack) {
        const transactions = [];
        const now = new Date();
        let txnId = 1000;
        for (let m = 0; m < monthsBack; m++) {
          const month = new Date(now.getFullYear(), now.getMonth() - m, 1);
          const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
          const txnCount = 15 + Math.floor(Math.random() * 20);
          for (let i = 0; i < txnCount; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const merchantList = merchants[category];
            const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
            const day = 1 + Math.floor(Math.random() * daysInMonth);
            const txnDate = new Date(month.getFullYear(), month.getMonth(), day);
            const cardId = cardIds[Math.floor(Math.random() * cardIds.length)];
            transactions.push({
              transactionId: 'TXN' + (txnId++),
              cardId: cardId,
              amount: parseFloat((10 + Math.random() * 490).toFixed(2)),
              merchantName: merchant,
              category: category,
              transactionDate: txnDate,
              description: category + ' purchase at ' + merchant
            });
          }
        }
        return transactions;
      }
      factory.fetchTransactions = function(filters) {
        const deferred = $q.defer();
        const cardIds = ['CC001', 'CC002', 'CC003', 'CC004'];
        const periodMap = { '1M': 1, '3M': 3, '6M': 6, '1Y': 12 };
        const monthsBack = periodMap[filters.period] || 6;
        setTimeout(function() {
          let transactions = generateMockTransactions(cardIds, monthsBack);
          if (filters.cardId && filters.cardId !== 'all') {
            transactions = transactions.filter(function(txn) {
              return txn.cardId === filters.cardId;
            });
          }
          deferred.resolve(transactions);
        }, 600);
        return deferred.promise;
      };
      factory.fetchMonthlyTransactions = function() {
        const deferred = $q.defer();
        const cardIds = ['CC001', 'CC002', 'CC003', 'CC004'];
        setTimeout(function() {
          const transactions = generateMockTransactions(cardIds, 1);
          deferred.resolve(transactions);
        }, 500);
        return deferred.promise;
      };
      return factory;
    }]);
})();