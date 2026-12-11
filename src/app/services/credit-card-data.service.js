(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
      var self = this;
      var cache = $cacheFactory('creditCardCache');
      var cacheTTL = 300000;
      var mockData = {
        cards: [
          { cardId: 'card1', userId: 'user123', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardLabel: 'Primary Card', issuer: 'Chase', creditLimit: 10000, availableCredit: 7500, outstandingBalance: 2500, currentMonthSpend: 1200, expiryDate: '12/25', isActive: true },
          { cardId: 'card2', userId: 'user123', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', cardLabel: 'Travel Card', issuer: 'Citi', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, currentMonthSpend: 800, expiryDate: '06/26', isActive: true },
          { cardId: 'card3', userId: 'user123', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardLabel: 'Business Card', issuer: 'Amex', creditLimit: 20000, availableCredit: 18000, outstandingBalance: 2000, currentMonthSpend: 500, expiryDate: '03/27', isActive: true }
        ]
      };
      self.fetchAllCardsSummary = function(userId) {
        var cacheKey = 'cards_' + userId;
        var cached = cache.get(cacheKey);
        if (cached && (Date.now() - cached.timestamp < cacheTTL)) {
          return $q.resolve(cached.data);
        }
        return $q.resolve(mockData.cards).then(function(cards) {
          cache.put(cacheKey, { data: cards, timestamp: Date.now() });
          return cards;
        });
      };
      self.getCardById = function(cardId) {
        return $q.resolve(mockData.cards.find(function(c) { return c.cardId === cardId; }));
      };
    }]);
})();