(function() {
  'use strict';
  angular.module('creditCardModule').factory('cardDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var cache = {};
    var cacheTTL = 300000;
    return {
      getAllCards: function() {
        var now = Date.now();
        if (cache.cards && (now - cache.cardsTime < cacheTTL)) {
          return $q.resolve(cache.cards);
        }
        return $http.get('https://api.creditcard.demo/api/cards', {
          headers: {'Authorization': 'Bearer ' + authService.getToken()}
        }).then(function(response) {
          cache.cards = response.data || [
            {cardId: 'c1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, status: 'Active', expiryDate: '12/25', monthlySpend: 8500},
            {cardId: 'c2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 20000, outstandingBalance: 10000, status: 'Active', expiryDate: '06/26', monthlySpend: 5200},
            {cardId: 'c3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 100000, availableCredit: 85000, outstandingBalance: 15000, status: 'Active', expiryDate: '03/27', monthlySpend: 12300}
          ];
          cache.cardsTime = now;
          return cache.cards;
        }).catch(function() {
          return cache.cards || [];
        });
      },
      getCardById: function(cardId) {
        return this.getAllCards().then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; }) || null;
        });
      }
    };
  }]);
})();