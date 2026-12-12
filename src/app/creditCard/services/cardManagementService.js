(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('CardManagementService', ['CardDataFactory', '$q', function(CardDataFactory, $q) {
      let cachedCards = null;
      let cacheTimestamp = null;
      const CACHE_DURATION = 300000;
      this.getAllCards = function() {
        const now = Date.now();
        if (cachedCards && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          return $q.resolve(angular.copy(cachedCards));
        }
        return CardDataFactory.fetchCards().then(function(cards) {
          const processedCards = cards.map(function(card) {
            card.availableCredit = card.creditLimit - card.outstandingBalance;
            return card;
          });
          cachedCards = processedCards;
          cacheTimestamp = Date.now();
          return angular.copy(processedCards);
        });
      };
      this.invalidateCache = function() {
        cachedCards = null;
        cacheTimestamp = null;
      };
    }]);
})();