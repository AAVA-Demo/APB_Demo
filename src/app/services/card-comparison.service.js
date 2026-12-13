(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardComparisonService', ['$q', function($q) {
      var self = this;
      self.compareCards = function(cards) {
        var deferred = $q.defer();
        if (!cards || cards.length === 0) {
          deferred.reject('No cards to compare');
          return deferred.promise;
        }
        var totalSpend = 0;
        var totalLimit = 0;
        var highestSpend = cards[0];
        var lowestSpend = cards[0];
        cards.forEach(function(card) {
          totalSpend += card.monthlySpend || 0;
          totalLimit += card.creditLimit || 0;
          if (card.monthlySpend > highestSpend.monthlySpend) {
            highestSpend = card;
          }
          if (card.monthlySpend < lowestSpend.monthlySpend) {
            lowestSpend = card;
          }
        });
        var avgUtilization = totalLimit > 0 ? ((totalSpend / totalLimit) * 100).toFixed(2) : 0;
        var comparison = {
          cards: cards,
          totalSpend: totalSpend,
          averageUtilization: avgUtilization,
          highestSpendCard: highestSpend,
          lowestSpendCard: lowestSpend
        };
        deferred.resolve(comparison);
        return deferred.promise;
      };
    }]);
})();