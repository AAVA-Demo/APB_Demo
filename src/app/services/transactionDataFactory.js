(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataFactory', ['$http', '$q', function($http, $q) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const mockTransactions = [];
      const now = new Date();
      for (let i = 0; i < 12; i++) {
        const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
        for (let j = 0; j < 20; j++) {
          const category = categories[Math.floor(Math.random() * categories.length)];
          mockTransactions.push({
            transactionId: `T${i}${j}${Date.now()}`,
            cardId: `C00${Math.floor(Math.random() * 3) + 1}`,
            amount: Math.floor(Math.random() * 5000) + 100,
            category: category,
            date: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
            description: `${category} purchase`,
            merchantName: `Merchant ${j}`
          });
        }
      }
      return {
        fetchTransactions: function(months) {
          const deferred = $q.defer();
          setTimeout(() => {
            deferred.resolve(mockTransactions);
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();