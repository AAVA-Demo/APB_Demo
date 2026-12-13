(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardManagementService', ['$q', 'cardDataService', 'userProfileService', 'cardMetricsService', function($q, cardDataService, userProfileService, cardMetricsService) {
      this.getAllCards = function(userId) {
        return cardDataService.fetchUserCards(userId).then(function(cards) {
          return cardMetricsService.enrichWithMetrics(cards);
        });
      };
      this.getCardById = function(cardId, userId) {
        return this.getAllCards(userId).then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; });
        });
      };
    }]);
})();