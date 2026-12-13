(function() {
  'use strict';
  angular.module('cardManagementModule', [])
    .service('CardManagementService', ['CardDataFactory', 'UserProfileFactory', '$q', function(CardDataFactory, UserProfileFactory, $q) {
      var self = this;
      self.loadUserCards = function() {
        var deferred = $q.defer();
        UserProfileFactory.getUserProfile().then(function(profile) {
          return CardDataFactory.fetchCardDetails(profile.registeredCards);
        }).then(function(cards) {
          var comparison = {
            cards: cards,
            comparisonMetrics: {
              highestSpend: {cardId: null, amount: 0},
              lowestUtilization: {cardId: null, percentage: 100}
            }
          };
          cards.forEach(function(card) {
            if (card.monthlySpend > comparison.comparisonMetrics.highestSpend.amount) {
              comparison.comparisonMetrics.highestSpend = {cardId: card.cardId, amount: card.monthlySpend};
            }
            var utilization = ((card.creditLimit - card.availableCredit) / card.creditLimit) * 100;
            if (utilization < comparison.comparisonMetrics.lowestUtilization.percentage) {
              comparison.comparisonMetrics.lowestUtilization = {cardId: card.cardId, percentage: utilization};
            }
          });
          deferred.resolve(comparison);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getCardById = function(cardId) {
        return CardDataFactory.fetchCardById(cardId);
      };
    }]);
})();