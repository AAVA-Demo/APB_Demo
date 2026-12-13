(function() {
  'use strict';
  angular.module('creditCardManagement').service('CardDataService', ['$http', '$q', 'CreditCardDataFactory', 'TransactionService', function($http, $q, CreditCardDataFactory, TransactionService) {
    var cache = {};
    this.getAllCards = function(userId) {
      if (cache.cards) {
        return $q.resolve(cache.cards);
      }
      return CreditCardDataFactory.getAllCards(userId).then(function(cards) {
        cache.cards = cards;
        return cards;
      });
    };
    this.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      this.getAllCards('user-001').then(function(cards) {
        var card = cards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          TransactionService.getTransactions('user-001', null).then(function(transactions) {
            var cardTransactions = transactions.filter(function(t) { return t.cardId === cardId; });
            var categoryBreakdown = {};
            cardTransactions.forEach(function(t) {
              if (!categoryBreakdown[t.category]) {
                categoryBreakdown[t.category] = 0;
              }
              categoryBreakdown[t.category] += t.amount;
            });
            var categoryArray = Object.keys(categoryBreakdown).map(function(key) {
              return { category: key, amount: categoryBreakdown[key] };
            });
            deferred.resolve({
              card: card,
              spendSummary: {
                cardId: cardId,
                totalSpend: cardTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0),
                categoryBreakdown: categoryArray,
                transactionCount: cardTransactions.length
              }
            });
          });
        } else {
          deferred.reject('Card not found');
        }
      });
      return deferred.promise;
    };
    this.clearCache = function() {
      cache = {};
    };
  }]);
})();