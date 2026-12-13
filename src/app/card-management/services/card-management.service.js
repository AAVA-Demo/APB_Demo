(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardManagementService', ['CreditCardDataFactory', 'UserProfileService', '$q', '$cacheFactory', CardManagementService]);

  function CardManagementService(CreditCardDataFactory, UserProfileService, $q, $cacheFactory) {
    var self = this;
    var cache = $cacheFactory('cardCache');
    var CACHE_TTL = 300000;

    self.getUserCards = function(userId) {
      var cacheKey = 'cards_' + userId;
      var cached = cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return UserProfileService.getUserCardAssociations(userId)
        .then(function(cardIds) {
          var promises = cardIds.map(function(cardId) {
            return CreditCardDataFactory.getCardDetails({ cardId: cardId }).$promise;
          });
          return $q.all(promises);
        })
        .then(function(cards) {
          cache.put(cacheKey, { data: cards, timestamp: Date.now() });
          return cards;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    };

    self.calculateMetrics = function(card) {
      var utilizationRate = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2) : 0;
      return {
        cardId: card.cardId,
        utilizationRate: utilizationRate,
        spendByCategory: card.spendByCategory || [],
        lastTransactionDate: card.lastTransactionDate || 'N/A',
        totalTransactions: card.totalTransactions || 0
      };
    };
  }
})();