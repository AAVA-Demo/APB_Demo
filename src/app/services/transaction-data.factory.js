(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', TransactionDataFactory]);
  function TransactionDataFactory($http, $q) {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    const merchants = {
      'Food & Dining': ['Starbucks', 'McDonalds', 'Olive Garden', 'Chipotle'],
      'Fuel': ['Shell', 'Exxon', 'BP', 'Chevron'],
      'Shopping': ['Amazon', 'Walmart', 'Target', 'Best Buy'],
      'Travel': ['United Airlines', 'Marriott', 'Uber', 'Airbnb'],
      'Entertainment': ['Netflix', 'Spotify', 'AMC Theaters', 'PlayStation'],
      'Utilities': ['Electric Company', 'Water Utility', 'Internet Provider', 'Gas Company'],
      'Healthcare': ['CVS Pharmacy', 'Walgreens', 'Health Clinic', 'Dental Office'],
      'Education': ['University', 'Online Course', 'Bookstore', 'Training Center'],
      'Miscellaneous': ['Hardware Store', 'Pet Store', 'Dry Cleaner', 'Post Office']
    };
    function generateMockTransactions(months) {
      const transactions = [];
      const today = new Date();
      let txId = 1;
      for (let m = 0; m < months; m++) {
        const monthDate = new Date(today.getFullYear(), today.getMonth() - m, 1);
        const txCount = Math.floor(Math.random() * 15) + 10;
        for (let i = 0; i < txCount; i++) {
          const category = categories[Math.floor(Math.random() * categories.length)];
          const merchantList = merchants[category];
          const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
          const day = Math.floor(Math.random() * 28) + 1;
          const txDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
          transactions.push({
            transactionId: 'TX' + String(txId++).padStart(6, '0'),
            cardId: 'CC00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 300) + 10,
            merchantName: merchant,
            category: category,
            transactionDate: txDate.toISOString().split('T')[0],
            description: category + ' purchase at ' + merchant
          });
        }
      }
      return transactions.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));
    }
    return {
      query: function(params) {
        const deferred = $q.defer();
        const months = params && params.months ? params.months : 12;
        setTimeout(() => {
          deferred.resolve(generateMockTransactions(months));
        }, 500);
        return deferred.promise;
      }
    };
  }
})();