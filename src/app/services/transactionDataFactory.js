(function() {
  'use strict';
  angular.module('creditCardApp').factory('transactionDataFactory', ['$http', '$q', 'authService', function($http, $q, authService) {
    const API_BASE = '/api';
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function generateMockTransactions() {
      const transactions = [];
      const now = new Date();
      for (let i = 0; i < 50; i++) {
        const daysAgo = Math.floor(Math.random() * 180);
        const txnDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
        const category = categories[Math.floor(Math.random() * categories.length)];
        const amount = parseFloat((Math.random() * 500 + 10).toFixed(2));
        transactions.push({
          id: 'txn_' + (i + 1),
          cardId: 'card_00' + (Math.floor(Math.random() * 3) + 1),
          date: txnDate.toISOString(),
          amount: amount,
          category: category,
          description: 'Transaction at merchant',
          merchantName: 'Merchant ' + (i + 1)
        });
      }
      return transactions;
    }
    return {
      fetchTransactions: function(dateRange) {
        const deferred = $q.defer();
        const mockTransactions = generateMockTransactions();
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 500);
        return deferred.promise;
      }
    };
  }]);
})();