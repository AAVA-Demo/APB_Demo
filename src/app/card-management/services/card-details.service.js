(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardDetailsService', ['$q', '$cacheFactory', 'CreditCardDataService', 'CardDataFactory', function($q, $cacheFactory, CreditCardDataService, CardDataFactory) {
      var self = this;
      var cache = $cacheFactory('cardDetailsCache');
      self.getCardDetails = function(cardIds) {
        var promises = cardIds.map(function(cardId) {
          var cached = cache.get(cardId);
          if (cached) return $q.resolve(cached);
          return CreditCardDataService.getCardById(cardId).then(function(card) {
            var model = CardDataFactory.createCardModel(card);
            cache.put(cardId, model);
            return model;
          });
        });
        return $q.all(promises);
      };
      self.getCardSpendAnalysis = function(cardId) {
        var mockAnalysis = {
          cardId: cardId,
          currentMonthSpend: 1200,
          previousMonthSpend: 1000,
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 370 },
            { category: 'Fuel', amount: 80 },
            { category: 'Shopping', amount: 300 }
          ]
        };
        return $q.resolve(mockAnalysis);
      };
    }]);
})();