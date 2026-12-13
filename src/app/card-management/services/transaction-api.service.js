(function() {
  'use strict';
  angular.module('creditCard.management').factory('TransactionApiService', TransactionApiService);
  TransactionApiService.$inject = ['$http', '$q'];
  function TransactionApiService($http, $q) {
    return {
      getCardTransactions: getCardTransactions
    };
    function getCardTransactions(cardId) {
      const mockTransactions = generateMockTransactions(cardId);
      return $q.resolve(mockTransactions);
    }
    function generateMockTransactions(cardId) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const merchants = ['Amazon', 'Swiggy', 'Shell', 'Flipkart', 'BookMyShow', 'Uber', 'Apollo Pharmacy', 'Coursera', 'Walmart'];
      const transactions = [];
      const now = new Date();
      for (let i = 0; i < 50; i++) {
        const daysAgo = Math.floor(Math.random() * 365);
        const txnDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
        transactions.push({
          id: cardId + '-txn-' + i,
          cardId: cardId,
          amount: Math.floor(Math.random() * 5000) + 100,
          category: categories[Math.floor(Math.random() * categories.length)],
          merchant: merchants[Math.floor(Math.random() * merchants.length)],
          date: txnDate.toISOString(),
          description: 'Transaction at ' + merchants[Math.floor(Math.random() * merchants.length)]
        });
      }
      return transactions;
    }
  }
})();