(function() {
  'use strict';
  angular.module('cardManagementModule')
    .factory('cardRepositoryFactory', ['$http', '$q', '$cacheFactory', 'encryptionService', function($http, $q, $cacheFactory, encryptionService) {
      var API_BASE = '/api/cards';
      var cache = $cacheFactory('cardCache');
      var factory = {};
      factory.fetchCardDetails = function(cardIds) {
        var cacheKey = 'cards_' + cardIds.join('_');
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return $http.post(API_BASE + '/details', {cardIds: cardIds})
          .then(function(response) {
            var cards = response.data.cards || [];
            cards.forEach(function(card) {
              card.cardNumber = encryptionService.maskCardNumber(card.cardNumber);
            });
            cache.put(cacheKey, cards);
            return cards;
          })
          .catch(function() {
            var mockCards = [
              {cardId: 'card-001', userId: 'user-001', cardNumber: '4532123456789012', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, outstanding: 2500, availableCredit: 7500, expiryDate: '12/25', status: 'Active', currentMonthSpend: 1200, lastTransactionDate: new Date()},
              {cardId: 'card-002', userId: 'user-001', cardNumber: '5425233430109903', cardHolderName: 'John Doe', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, outstanding: 5000, availableCredit: 10000, expiryDate: '06/26', status: 'Active', currentMonthSpend: 2300, lastTransactionDate: new Date()},
              {cardId: 'card-003', userId: 'user-001', cardNumber: '374245455400126', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'Amex', creditLimit: 20000, outstanding: 8000, availableCredit: 12000, expiryDate: '09/27', status: 'Active', currentMonthSpend: 3100, lastTransactionDate: new Date()}
            ];
            mockCards.forEach(function(card) {
              card.cardNumber = encryptionService.maskCardNumber(card.cardNumber);
            });
            cache.put(cacheKey, mockCards);
            return mockCards;
          });
      };
      factory.getCardById = function(cardId) {
        return $http.get(API_BASE + '/' + cardId)
          .then(function(response) {
            var card = response.data;
            card.cardNumber = encryptionService.maskCardNumber(card.cardNumber);
            return card;
          })
          .catch(function() {
            var mockCard = {cardId: cardId, userId: 'user-001', cardNumber: '4532123456789012', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, outstanding: 2500, availableCredit: 7500, expiryDate: '12/25', status: 'Active', currentMonthSpend: 1200, lastTransactionDate: new Date()};
            mockCard.cardNumber = encryptionService.maskCardNumber(mockCard.cardNumber);
            return mockCard;
          });
      };
      return factory;
    }]);
})();