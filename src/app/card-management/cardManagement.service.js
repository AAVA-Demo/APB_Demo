(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardManagementService', ['$q', '$cacheFactory', 'CreditCardDataFactory', 'API_CONFIG', function($q, $cacheFactory, CreditCardDataFactory, API_CONFIG) {
      const cache = $cacheFactory('cardManagementCache');
      const CACHE_KEY = 'allCards';
      this.getAllCards = function() {
        const cached = cache.get(CACHE_KEY);
        if (cached) {
          return $q.resolve(cached);
        }
        return CreditCardDataFactory.fetchAllCards()
          .then(function(cards) {
            cache.put(CACHE_KEY, cards);
            return cards;
          })
          .catch(function(error) {
            console.error('Error in CardManagementService.getAllCards:', error);
            return $q.reject(error);
          });
      };
      this.getCardById = function(cardId) {
        const cached = cache.get(CACHE_KEY);
        if (cached && Array.isArray(cached)) {
          const card = cached.find(function(c) { return c.cardId === cardId; });
          if (card) {
            return $q.resolve(card);
          }
        }
        return CreditCardDataFactory.getCardById(cardId)
          .catch(function(error) {
            console.error('Error in CardManagementService.getCardById:', error);
            return $q.reject(error);
          });
      };
      this.calculateUtilization = function(card) {
        if (!card || !card.totalCreditLimit || card.totalCreditLimit === 0) {
          return 0;
        }
        return ((card.outstandingAmount || 0) / card.totalCreditLimit * 100).toFixed(2);
      };
      this.getCardComparison = function(cards) {
        if (!cards || !Array.isArray(cards)) {
          return null;
        }
        const comparison = {
          cards: cards,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          averageUtilization: 0
        };
        let totalUtilization = 0;
        cards.forEach(function(card) {
          comparison.totalCreditLimit += card.totalCreditLimit || 0;
          comparison.totalAvailableCredit += card.availableCredit || 0;
          comparison.totalOutstandingAmount += card.outstandingAmount || 0;
          totalUtilization += parseFloat(this.calculateUtilization(card)) || 0;
        }.bind(this));
        comparison.averageUtilization = cards.length > 0 ? (totalUtilization / cards.length).toFixed(2) : 0;
        return comparison;
      };
      this.clearCache = function() {
        cache.remove(CACHE_KEY);
      };
    }]);
})();