(function() {
  'use strict';
  angular.module('creditCardModule', [])
    .service('cardManagementService', ['creditCardDataFactory', 'userProfileService', '$q', function(creditCardDataFactory, userProfileService, $q) {
      var cachedCards = null;
      this.getUserCards = function() {
        if (cachedCards) {
          return $q.resolve(angular.copy(cachedCards));
        }
        return userProfileService.getCurrentUserId().then(function(userId) {
          return creditCardDataFactory.fetchCards(userId);
        }).then(function(cards) {
          cachedCards = cards;
          return angular.copy(cards);
        });
      };
      this.compareCards = function(selectedCardIds) {
        return this.getUserCards().then(function(cards) {
          var selectedCards = cards.filter(function(card) {
            return selectedCardIds.indexOf(card.cardId) !== -1;
          });
          var metrics = {
            totalSpend: 0,
            totalLimit: 0,
            avgUtilization: 0
          };
          selectedCards.forEach(function(card) {
            metrics.totalSpend += card.monthlySpend || 0;
            metrics.totalLimit += card.creditLimit || 0;
          });
          if (metrics.totalLimit > 0) {
            var totalUsed = selectedCards.reduce(function(sum, card) {
              return sum + (card.currentBalance || 0);
            }, 0);
            metrics.avgUtilization = (totalUsed / metrics.totalLimit) * 100;
          }
          return {
            selectedCards: selectedCards,
            comparisonMetrics: metrics
          };
        });
      };
      this.invalidateCache = function() {
        cachedCards = null;
      };
    }]);
})();