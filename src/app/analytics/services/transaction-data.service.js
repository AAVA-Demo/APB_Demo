(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var mockTransactions = [
        {transactionId: 't1', cardId: 'card1', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant A', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
        {transactionId: 't2', cardId: 'card1', amount: 3500, category: 'Shopping', merchant: 'Store B', transactionDate: new Date('2024-01-20'), description: 'Clothing'},
        {transactionId: 't3', cardId: 'card2', amount: 800, category: 'Fuel', merchant: 'Gas Station C', transactionDate: new Date('2024-01-22'), description: 'Fuel'},
        {transactionId: 't4', cardId: 'card1', amount: 2000, category: 'Entertainment', merchant: 'Cinema D', transactionDate: new Date('2024-02-05'), description: 'Movie tickets'},
        {transactionId: 't5', cardId: 'card3', amount: 5000, category: 'Travel', merchant: 'Airline E', transactionDate: new Date('2024-02-10'), description: 'Flight booking'},
        {transactionId: 't6', cardId: 'card2', amount: 1500, category: 'Utilities', merchant: 'Electric Co', transactionDate: new Date('2024-02-15'), description: 'Electricity bill'},
        {transactionId: 't7', cardId: 'card1', amount: 900, category: 'Healthcare', merchant: 'Pharmacy F', transactionDate: new Date('2024-03-01'), description: 'Medicines'},
        {transactionId: 't8', cardId: 'card3', amount: 4000, category: 'Education', merchant: 'Institute G', transactionDate: new Date('2024-03-05'), description: 'Course fee'},
        {transactionId: 't9', cardId: 'card2', amount: 600, category: 'Miscellaneous', merchant: 'Store H', transactionDate: new Date('2024-03-10'), description: 'General'},
        {transactionId: 't10', cardId: 'card1', amount: 1100, category: 'Food & Dining', merchant: 'Cafe I', transactionDate: new Date('2024-03-15'), description: 'Lunch'}
      ];
      self.getTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockTransactions));
        }, 400);
        return deferred.promise;
      };
    }]);
})();