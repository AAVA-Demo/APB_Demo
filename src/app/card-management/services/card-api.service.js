(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardApiService', ['$q', 'CardDataFactory', 'CardDetailsService', function($q, CardDataFactory, CardDetailsService) {
      var self = this;
      self.getAllCards = function(userId) {
        return CardDetailsService.getCardDetails(['card1', 'card2', 'card3']);
      };
      self.getCardSpendAnalysis = function(cardId) {
        var mockAnalysis = {
          cardId: cardId,
          currentMonthSpend: 1200,
          previousMonthSpend: 1000,
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 370 },
            { category: 'Fuel', amount: 80 },
            { category: 'Shopping', amount: 300 },
            { category: 'Travel', amount: 500 },
            { category: 'Entertainment', amount: 120 },
            { category: 'Utilities', amount: 200 },
            { category: 'Healthcare', amount: 90 },
            { category: 'Education', amount: 180 },
            { category: 'Miscellaneous', amount: 50 }
          ]
        };
        return $q.resolve(mockAnalysis);
      };
    }]);
})();