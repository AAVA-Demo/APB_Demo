(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.fetchTransactions = function(month) {
      var mockTransactions = [
        {transactionId: 't001', cardId: 'card001', amount: 85.50, category: 'Food & Dining', merchant: 'Restaurant A', date: new Date('2024-12-05'), description: 'Dinner'},
        {transactionId: 't002', cardId: 'card001', amount: 120.00, category: 'Fuel', merchant: 'Gas Station B', date: new Date('2024-12-07'), description: 'Fuel'},
        {transactionId: 't003', cardId: 'card002', amount: 450.00, category: 'Shopping', merchant: 'Store C', date: new Date('2024-12-10'), description: 'Clothing'},
        {transactionId: 't004', cardId: 'card002', amount: 1200.00, category: 'Travel', merchant: 'Airline D', date: new Date('2024-12-12'), description: 'Flight tickets'},
        {transactionId: 't005', cardId: 'card003', amount: 75.00, category: 'Entertainment', merchant: 'Cinema E', date: new Date('2024-12-15'), description: 'Movie tickets'},
        {transactionId: 't006', cardId: 'card001', amount: 200.00, category: 'Utilities', merchant: 'Utility Co F', date: new Date('2024-12-18'), description: 'Electric bill'},
        {transactionId: 't007', cardId: 'card003', amount: 350.00, category: 'Healthcare', merchant: 'Clinic G', date: new Date('2024-12-20'), description: 'Medical consultation'},
        {transactionId: 't008', cardId: 'card002', amount: 500.00, category: 'Education', merchant: 'Institute H', date: new Date('2024-12-22'), description: 'Course fee'},
        {transactionId: 't009', cardId: 'card001', amount: 1500.75, category: 'Miscellaneous', merchant: 'Various', date: new Date('2024-12-25'), description: 'Other expenses'}
      ];
      return $q.resolve(mockTransactions);
    };
  }]);
})();