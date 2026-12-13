(function() {
  'use strict';
  angular.module('creditCard.analytics').factory('TransactionApiService', TransactionApiService);
  TransactionApiService.$inject = ['$http', '$q'];
  function TransactionApiService($http, $q) {
    return {
      fetchTransactions: fetchTransactions
    };
    function fetchTransactions(filter) {
      const mockTransactions = generateMockTransactions();
      return $q.resolve(mockTransactions);
    }
    function generateMockTransactions() {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const merchants = ['Amazon', 'Swiggy', 'Shell', 'Flipkart', 'BookMyShow', 'Uber', 'Apollo Pharmacy', 'Coursera', 'Walmart', 'Zomato', 'HP Petrol', 'Myntra'];
      const transactions = [];
      const now = new Date();
      for (let i = 0; i < 100; i++) {
        const daysAgo = Math.floor(Math.random() * 180);
        const txnDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
        transactions.push({
          id: 'txn-' + i,
          cardId: 'card00' + (Math.floor(Math.random() * 3) + 1),
          amount: Math.floor(Math.random() * 8000) + 100,
          category: categories[Math.floor(Math.random() * categories.length)],
          merchant: merchants[Math.floor(Math.random() * merchants.length)],
          date: txnDate.toISOString(),
          description: 'Purchase at ' + merchants[Math.floor(Math.random() * merchants.length)]
        });
      }
      return transactions;
    }
  }
})();