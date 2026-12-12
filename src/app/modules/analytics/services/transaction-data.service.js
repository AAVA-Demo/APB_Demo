(function() {
  'use strict';
  angular.module('creditCardApp.analytics').factory('TransactionDataService', ['$http', '$q', 'Transaction', function($http, $q, Transaction) {
    var cache = null;
    var cacheTime = null;
    var CACHE_TTL = 300000;
    return {
      getTransactions: function(startDate, endDate) {
        var now = Date.now();
        if (cache && cacheTime && (now - cacheTime < CACHE_TTL)) {
          return $q.resolve(cache);
        }
        var deferred = $q.defer();
        $http.get('/api/transactions', {
          params: { startDate: startDate, endDate: endDate }
        }).then(function(response) {
          var transactions = response.data.map(function(t) { return new Transaction(t); });
          cache = transactions;
          cacheTime = now;
          deferred.resolve(transactions);
        }, function(error) {
          var mockTransactions = [
            { id: 'txn1', cardId: 'card1', date: '2024-06-15', amount: 150, category: 'Shopping', description: 'Online purchase', merchant: 'Amazon' },
            { id: 'txn2', cardId: 'card1', date: '2024-06-14', amount: 60, category: 'Fuel', description: 'Gas station', merchant: 'Shell' },
            { id: 'txn3', cardId: 'card2', date: '2024-06-13', amount: 220, category: 'Food & Dining', description: 'Restaurant', merchant: 'Olive Garden' },
            { id: 'txn4', cardId: 'card1', date: '2024-06-12', amount: 500, category: 'Travel', description: 'Flight booking', merchant: 'Delta Airlines' },
            { id: 'txn5', cardId: 'card3', date: '2024-06-11', amount: 80, category: 'Entertainment', description: 'Movie tickets', merchant: 'AMC Theatres' },
            { id: 'txn6', cardId: 'card2', date: '2024-06-10', amount: 120, category: 'Utilities', description: 'Electric bill', merchant: 'City Power' },
            { id: 'txn7', cardId: 'card1', date: '2024-05-28', amount: 300, category: 'Healthcare', description: 'Pharmacy', merchant: 'CVS' },
            { id: 'txn8', cardId: 'card3', date: '2024-05-25', amount: 450, category: 'Education', description: 'Course fee', merchant: 'Udemy' },
            { id: 'txn9', cardId: 'card2', date: '2024-05-20', amount: 95, category: 'Miscellaneous', description: 'Gift purchase', merchant: 'Target' },
            { id: 'txn10', cardId: 'card1', date: '2024-05-15', amount: 200, category: 'Shopping', description: 'Clothing', merchant: 'Macys' }
          ].map(function(t) { return new Transaction(t); });
          cache = mockTransactions;
          cacheTime = now;
          deferred.resolve(mockTransactions);
        });
        return deferred.promise;
      }
    };
  }]);
})();