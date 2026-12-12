(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', TransactionDataService);
  TransactionDataService.$inject = ['$http', '$q', 'API_CONFIG', 'AuthService'];
  function TransactionDataService($http, $q, API_CONFIG, AuthService) {
    var mockTransactions = [
      {transactionId: 'T001', cardId: 'CC001', amount: 250, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15', description: 'Dinner'},
      {transactionId: 'T002', cardId: 'CC001', amount: 80, category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: '2024-01-16', description: 'Fuel'},
      {transactionId: 'T003', cardId: 'CC002', amount: 500, category: 'Shopping', merchant: 'Mall Store', transactionDate: '2024-01-17', description: 'Clothing'},
      {transactionId: 'T004', cardId: 'CC003', amount: 1200, category: 'Travel', merchant: 'Airline', transactionDate: '2024-01-18', description: 'Flight booking'}
    ];
    this.getTransactionHistory = function(dateRange) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(mockTransactions);
      }, 300);
      return deferred.promise;
    };
    this.getTransactionsByCategory = function(category) {
      var deferred = $q.defer();
      var filtered = mockTransactions.filter(function(t) {
        return t.category === category;
      });
      setTimeout(function() {
        deferred.resolve(filtered);
      }, 200);
      return deferred.promise;
    };
  }
})();