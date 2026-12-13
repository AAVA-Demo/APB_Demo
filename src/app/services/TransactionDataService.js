(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.getTransactions = function(userId, filters) {
      var deferred = $q.defer();
      var params = {userId: userId};
      if (filters) {
        if (filters.startDate) params.startDate = filters.startDate;
        if (filters.endDate) params.endDate = filters.endDate;
        if (filters.category) params.category = filters.category;
      }
      var queryString = Object.keys(params).map(function(key) {
        return key + '=' + encodeURIComponent(params[key]);
      }).join('&');
      $http.get('/api/transactions?' + queryString)
        .then(function(response) {
          var transactions = response.data.map(function(data) { return new Transaction(data); });
          deferred.resolve(transactions);
        }, function(error) {
          var mockTransactions = [
            {transactionId: 'txn-001', cardId: 'card-001', amount: 125.50, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15', description: 'Dinner'},
            {transactionId: 'txn-002', cardId: 'card-001', amount: 60.00, category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: '2024-01-16', description: 'Fuel'},
            {transactionId: 'txn-003', cardId: 'card-002', amount: 450.00, category: 'Shopping', merchant: 'Store DEF', transactionDate: '2024-01-17', description: 'Clothing'},
            {transactionId: 'txn-004', cardId: 'card-002', amount: 800.00, category: 'Travel', merchant: 'Airline GHI', transactionDate: '2024-01-18', description: 'Flight ticket'},
            {transactionId: 'txn-005', cardId: 'card-003', amount: 50.00, category: 'Entertainment', merchant: 'Cinema JKL', transactionDate: '2024-01-19', description: 'Movie tickets'},
            {transactionId: 'txn-006', cardId: 'card-003', amount: 120.00, category: 'Utilities', merchant: 'Electric Company', transactionDate: '2024-01-20', description: 'Electric bill'},
            {transactionId: 'txn-007', cardId: 'card-001', amount: 200.00, category: 'Healthcare', merchant: 'Clinic MNO', transactionDate: '2024-01-21', description: 'Medical checkup'},
            {transactionId: 'txn-008', cardId: 'card-002', amount: 300.00, category: 'Education', merchant: 'Online Course', transactionDate: '2024-01-22', description: 'Course fee'},
            {transactionId: 'txn-009', cardId: 'card-003', amount: 75.00, category: 'Miscellaneous', merchant: 'Store PQR', transactionDate: '2024-01-23', description: 'Misc items'},
            {transactionId: 'txn-010', cardId: 'card-001', amount: 180.00, category: 'Food & Dining', merchant: 'Cafe STU', transactionDate: '2024-02-01', description: 'Lunch'},
            {transactionId: 'txn-011', cardId: 'card-002', amount: 90.00, category: 'Fuel', merchant: 'Gas Station VWX', transactionDate: '2024-02-02', description: 'Fuel'},
            {transactionId: 'txn-012', cardId: 'card-003', amount: 600.00, category: 'Shopping', merchant: 'Mall YZ', transactionDate: '2024-02-03', description: 'Electronics'}
          ];
          var transactions = mockTransactions.map(function(data) { return new Transaction(data); });
          deferred.resolve(transactions);
        });
      return deferred.promise;
    };
  }]);
})();