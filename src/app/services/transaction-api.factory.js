(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionAPI', ['$http', '$q', function($http, $q) {
    var mockTransactions = [
      { id: 't1', cardId: 'card1', amount: 150, date: '2024-01-15', description: 'Starbucks Coffee', merchantName: 'Starbucks' },
      { id: 't2', cardId: 'card1', amount: 200, date: '2024-01-20', description: 'Shell Gas Station', merchantName: 'Shell' },
      { id: 't3', cardId: 'card2', amount: 300, date: '2024-01-18', description: 'Amazon Purchase', merchantName: 'Amazon' },
      { id: 't4', cardId: 'card3', amount: 450, date: '2024-01-22', description: 'Delta Airlines', merchantName: 'Delta' },
      { id: 't5', cardId: 'card1', amount: 75, date: '2024-01-25', description: 'Netflix Subscription', merchantName: 'Netflix' },
      { id: 't6', cardId: 'card2', amount: 120, date: '2024-01-28', description: 'Walmart Shopping', merchantName: 'Walmart' },
      { id: 't7', cardId: 'card3', amount: 85, date: '2023-12-10', description: 'McDonald Restaurant', merchantName: 'McDonald' },
      { id: 't8', cardId: 'card1', amount: 60, date: '2023-12-15', description: 'BP Gas', merchantName: 'BP' },
      { id: 't9', cardId: 'card2', amount: 250, date: '2023-11-20', description: 'Target Store', merchantName: 'Target' },
      { id: 't10', cardId: 'card3', amount: 180, date: '2023-11-25', description: 'Uber Ride', merchantName: 'Uber' }
    ];
    return {
      getTransactions: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockTransactions));
        }, 500);
        return deferred.promise;
      },
      getTransactionsByDateRange: function(startDate, endDate) {
        var deferred = $q.defer();
        setTimeout(function() {
          var filtered = mockTransactions.filter(function(t) {
            var tDate = new Date(t.date);
            return tDate >= new Date(startDate) && tDate <= new Date(endDate);
          });
          deferred.resolve(angular.copy(filtered));
        }, 500);
        return deferred.promise;
      }
    };
  }]);
})();