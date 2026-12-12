(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('TransactionProcessingService', ['$http', 'API_ENDPOINTS', '$q', function($http, API_ENDPOINTS, $q) {
      var self = this;
      var mockTransactions = [
        {transactionId: 't1', cardId: 'c1', amount: 1250, category: 'Food & Dining', merchant: 'Restaurant A', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
        {transactionId: 't2', cardId: 'c1', amount: 850, category: 'Fuel', merchant: 'Gas Station B', transactionDate: new Date('2024-01-18'), description: 'Fuel'},
        {transactionId: 't3', cardId: 'c2', amount: 3200, category: 'Shopping', merchant: 'Store C', transactionDate: new Date('2024-01-20'), description: 'Electronics'},
        {transactionId: 't4', cardId: 'c2', amount: 450, category: 'Entertainment', merchant: 'Cinema D', transactionDate: new Date('2024-01-22'), description: 'Movie'},
        {transactionId: 't5', cardId: 'c3', amount: 1800, category: 'Travel', merchant: 'Airline E', transactionDate: new Date('2024-01-25'), description: 'Flight'},
        {transactionId: 't6', cardId: 'c1', amount: 650, category: 'Utilities', merchant: 'Utility F', transactionDate: new Date('2024-01-28'), description: 'Electric Bill'}
      ];
      self.getMonthlyTransactions = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 200);
        return deferred.promise;
      };
    }]);
})();