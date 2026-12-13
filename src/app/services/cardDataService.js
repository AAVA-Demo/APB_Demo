(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['$http', '$q', '$cacheFactory', 'API_ENDPOINTS', function($http, $q, $cacheFactory, API_ENDPOINTS) {
      var self = this;
      var cache = $cacheFactory('cardDataCache');
      self.getCardDetails = function(cardId) {
        var cached = cache.get(cardId);
        if (cached) {
          return $q.resolve(cached);
        }
        var deferred = $q.defer();
        var mockCards = {
          'card1': {cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 10000, availableCredit: 7500, outstandingBalance: 2500, monthlySpend: 1250.50, expiryDate: '12/25', isActive: true, lastUpdated: new Date()},
          'card2': {cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 5000, availableCredit: 3200, outstandingBalance: 1800, monthlySpend: 890.75, expiryDate: '06/26', isActive: true, lastUpdated: new Date()},
          'card3': {cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 15000, availableCredit: 13500, outstandingBalance: 1500, monthlySpend: 450.00, expiryDate: '03/27', isActive: true, lastUpdated: new Date()}
        };
        var cardData = mockCards[cardId];
        if (cardData) {
          cache.put(cardId, cardData);
          deferred.resolve(cardData);
        } else {
          deferred.reject('Card not found');
        }
        return deferred.promise;
      };
    }]);
})();