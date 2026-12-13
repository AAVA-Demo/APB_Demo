(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardRepository', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const cache = $cacheFactory('creditCardCache');
      const API_BASE = '/api';
      
      const mockCards = [
        { cardId: 'CC001', cardName: 'Platinum Rewards', cardNumber: '**** 1234', creditLimit: 50000, outstandingAmount: 12500, availableCredit: 37500, monthlySpend: 8200 },
        { cardId: 'CC002', cardName: 'Gold Cashback', cardNumber: '**** 5678', creditLimit: 30000, outstandingAmount: 5400, availableCredit: 24600, monthlySpend: 4100 },
        { cardId: 'CC003', cardName: 'Travel Elite', cardNumber: '**** 9012', creditLimit: 75000, outstandingAmount: 18900, availableCredit: 56100, monthlySpend: 11300 }
      ];
      
      return {
        fetchCards: function() {
          const cached = cache.get('allCards');
          if (cached) {
            return $q.resolve(cached);
          }
          return $q.resolve(mockCards).then(function(data) {
            cache.put('allCards', data);
            return data;
          });
        },
        getCardById: function(cardId) {
          return this.fetchCards().then(function(cards) {
            return cards.find(function(c) { return c.cardId === cardId; });
          });
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();