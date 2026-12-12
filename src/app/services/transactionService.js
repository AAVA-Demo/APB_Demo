(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'CATEGORIES', function($http, $q, CATEGORIES) {
    const API_BASE = '/api/transactions';
    this.getTransactions = function(months) {
      return $http.get(API_BASE + '?months=' + months).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getMockTransactions = function(months) {
      const mockTransactions = [];
      const categories = CATEGORIES;
      const merchants = ['Amazon', 'Walmart', 'Shell', 'Starbucks', 'Delta Airlines', 'Netflix', 'Electric Co', 'Hospital', 'University', 'Misc Store'];
      for (let i = 0; i < months * 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        mockTransactions.push({
          transactionId: 'T' + (1000 + i),
          cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
          amount: Math.floor(Math.random() * 500) + 10,
          category: categories[Math.floor(Math.random() * categories.length)],
          date: date.toISOString(),
          merchant: merchants[Math.floor(Math.random() * merchants.length)],
          description: 'Transaction ' + i
        });
      }
      return $q.resolve(mockTransactions);
    };
  }]);
})();