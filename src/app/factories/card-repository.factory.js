(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryFactory', CardRepositoryFactory);
  CardRepositoryFactory.$inject = ['ApiService', '$q', '$cacheFactory'];
  function CardRepositoryFactory(ApiService, $q, $cacheFactory) {
    var cache = $cacheFactory('cardCache');
    return {
      getUserCards: function(userId) {
        var cacheKey = 'cards_' + userId;
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return ApiService.get('/users/' + userId + '/cards')
          .then(function(data) {
            var cards = data.map(function(card) {
              return {
                cardId: card.cardId,
                cardNumber: card.cardNumber,
                cardType: card.cardType,
                cardHolderName: card.cardHolderName,
                expiryDate: card.expiryDate,
                creditLimit: card.creditLimit || 0,
                availableCredit: card.availableCredit || 0,
                outstandingBalance: card.outstandingBalance || 0,
                utilizationRate: 0,
                monthlySpend: 0,
                isActive: card.isActive !== false
              };
            });
            cache.put(cacheKey, cards);
            return cards;
          });
      }
    };
  }
})();