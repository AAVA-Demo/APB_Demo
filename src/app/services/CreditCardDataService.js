(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('creditCardCache');
    var self = this;
    self.getCardsByIds = function(cardIds) {
      var deferred = $q.defer();
      var cacheKey = 'cards_' + cardIds.join('_');
      var cachedData = cache.get(cacheKey);
      if (cachedData) {
        deferred.resolve(cachedData);
        return deferred.promise;
      }
      $http.get('/api/creditcards?ids=' + cardIds.join(','))
        .then(function(response) {
          var cards = response.data.map(function(data) { return new CreditCard(data); });
          cache.put(cacheKey, cards);
          deferred.resolve(cards);
        }, function(error) {
          var mockData = [
            {cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, monthlySpend: 2200},
            {cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, monthlySpend: 3800},
            {cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, monthlySpend: 4500}
          ];
          var cards = mockData.map(function(data) { return new CreditCard(data); });
          cache.put(cacheKey, cards);
          deferred.resolve(cards);
        });
      return deferred.promise;
    };
    self.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      var cacheKey = 'card_detail_' + cardId;
      var cachedData = cache.get(cacheKey);
      if (cachedData) {
        deferred.resolve(cachedData);
        return deferred.promise;
      }
      $http.get('/api/creditcards/' + cardId + '/details')
        .then(function(response) {
          var card = new CreditCard(response.data);
          cache.put(cacheKey, card);
          deferred.resolve(card);
        }, function(error) {
          var mockCard = new CreditCard({
            cardId: cardId,
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            issuer: 'Chase',
            creditLimit: 10000,
            currentBalance: 3500,
            availableCredit: 6500,
            outstandingAmount: 3500,
            monthlySpend: 2200
          });
          cache.put(cacheKey, mockCard);
          deferred.resolve(mockCard);
        });
      return deferred.promise;
    };
  }]);
})();