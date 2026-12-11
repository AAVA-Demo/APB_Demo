(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var mockTransactions = [
      { transactionId: 'txn1', cardId: 'card1', amount: 150, currency: 'USD', merchantName: 'Starbucks', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Coffee' },
      { transactionId: 'txn2', cardId: 'card1', amount: 80, currency: 'USD', merchantName: 'Shell', category: 'Fuel', transactionDate: new Date('2024-01-16'), description: 'Gas' },
      { transactionId: 'txn3', cardId: 'card2', amount: 500, currency: 'USD', merchantName: 'Amazon', category: 'Shopping', transactionDate: new Date('2024-01-17'), description: 'Electronics' },
      { transactionId: 'txn4', cardId: 'card2', amount: 1200, currency: 'USD', merchantName: 'Delta Airlines', category: 'Travel', transactionDate: new Date('2024-01-18'), description: 'Flight' },
      { transactionId: 'txn5', cardId: 'card3', amount: 200, currency: 'USD', merchantName: 'AMC Theaters', category: 'Entertainment', transactionDate: new Date('2024-01-19'), description: 'Movie tickets' },
      { transactionId: 'txn6', cardId: 'card3', amount: 300, currency: 'USD', merchantName: 'Electric Company', category: 'Utilities', transactionDate: new Date('2024-01-20'), description: 'Electricity bill' },
      { transactionId: 'txn7', cardId: 'card1', amount: 450, currency: 'USD', merchantName: 'CVS Pharmacy', category: 'Healthcare', transactionDate: new Date('2024-02-10'), description: 'Prescription' },
      { transactionId: 'txn8', cardId: 'card2', amount: 800, currency: 'USD', merchantName: 'University Bookstore', category: 'Education', transactionDate: new Date('2024-02-12'), description: 'Textbooks' },
      { transactionId: 'txn9', cardId: 'card3', amount: 120, currency: 'USD', merchantName: 'Target', category: 'Miscellaneous', transactionDate: new Date('2024-02-15'), description: 'Household items' },
      { transactionId: 'txn10', cardId: 'card1', amount: 250, currency: 'USD', merchantName: 'Olive Garden', category: 'Food & Dining', transactionDate: new Date('2024-03-05'), description: 'Dinner' }
    ];
    var cache = null;
    this.fetchTransactions = function(userId, months) {
      if (cache) {
        return $q.resolve(cache);
      }
      var deferred = $q.defer();
      $http.get('/api/transactions?userId=' + userId + '&months=' + months, { headers: { 'Authorization': 'Bearer ' + authService.getToken() } })
        .then(function(response) {
          cache = response.data;
          deferred.resolve(response.data);
        })
        .catch(function() {
          cache = mockTransactions;
          deferred.resolve(mockTransactions);
        });
      return deferred.promise;
    };
  }]);
})();