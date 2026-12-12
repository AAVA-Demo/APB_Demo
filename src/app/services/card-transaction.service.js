(function() {
  'use strict';
  angular.module('creditCardApp').service('CardTransactionService', ['$http', '$q', function($http, $q) {
    this.getCardSpend = function(cardId) {
      var deferred = $q.defer();
      var mockTransactions = [
        { cardId: 'card1', amount: 150, date: '2024-01-15' },
        { cardId: 'card1', amount: 200, date: '2024-01-20' },
        { cardId: 'card2', amount: 300, date: '2024-01-18' },
        { cardId: 'card3', amount: 450, date: '2024-01-22' }
      ];
      var cardTransactions = mockTransactions.filter(function(t) { return t.cardId === cardId; });
      var currentMonth = new Date().getMonth();
      var currentYear = new Date().getFullYear();
      var monthlySpend = cardTransactions.filter(function(t) {
        var tDate = new Date(t.date);
        return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
      }).reduce(function(sum, t) { return sum + t.amount; }, 0);
      deferred.resolve({
        monthlySpend: monthlySpend,
        totalTransactions: cardTransactions.length,
        lastTransactionDate: cardTransactions.length > 0 ? cardTransactions[cardTransactions.length - 1].date : null
      });
      return deferred.promise;
    };
  }]);
})();