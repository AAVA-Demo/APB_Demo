(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
      var cache = $cacheFactory('cardCache');
      var mockCards = [
        {cardId: 'card_001', userId: 'user_12345', cardType: 'Visa Signature', cardNumber: '**** **** **** 1234', creditLimit: 15000, availableCredit: 12500, outstandingBalance: 2500, issuerName: 'Chase Bank', expiryDate: '12/2026'},
        {cardId: 'card_002', userId: 'user_12345', cardType: 'Mastercard Platinum', cardNumber: '**** **** **** 5678', creditLimit: 10000, availableCredit: 8200, outstandingBalance: 1800, issuerName: 'Citibank', expiryDate: '08/2025'},
        {cardId: 'card_003', userId: 'user_12345', cardType: 'Amex Gold', cardNumber: '**** ****** *9012', creditLimit: 20000, availableCredit: 15000, outstandingBalance: 5000, issuerName: 'American Express', expiryDate: '03/2027'},
        {cardId: 'card_004', userId: 'user_12345', cardType: 'Visa Infinite', cardNumber: '**** **** **** 3456', creditLimit: 25000, availableCredit: 22000, outstandingBalance: 3000, issuerName: 'Bank of America', expiryDate: '11/2026'},
        {cardId: 'card_005', userId: 'user_12345', cardType: 'Mastercard World Elite', cardNumber: '**** **** **** 7890', creditLimit: 30000, availableCredit: 28500, outstandingBalance: 1500, issuerName: 'Wells Fargo', expiryDate: '06/2028'}
      ];
      this.getAllCards = function(cardIds) {
        var cached = cache.get('allCards');
        if (cached) return $q.resolve(cached);
        cache.put('allCards', mockCards);
        return $q.resolve(mockCards);
      };
      this.getCardById = function(cardId) {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        return $q.resolve(card);
      };
      this.getCardSpendAnalysis = function(cardId) {
        var mockAnalysis = {
          cardId: cardId,
          monthlySpend: 1234.56,
          categoryBreakdown: [
            {category: 'Food & Dining', amount: 450.00},
            {category: 'Fuel', amount: 200.00},
            {category: 'Shopping', amount: 300.00},
            {category: 'Travel', amount: 150.00},
            {category: 'Entertainment', amount: 134.56}
          ],
          lastUpdated: new Date()
        };
        return $q.resolve(mockAnalysis);
      };
    }]);
})();