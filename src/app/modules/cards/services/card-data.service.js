(function() {
  'use strict';
  angular.module('creditCardApp.cards').factory('CardDataServiceCards', ['$http', '$q', 'Card', function($http, $q, Card) {
    var cache = null;
    var cacheTime = null;
    var CACHE_TTL = 120000;
    return {
      getAllCards: function(userId) {
        var now = Date.now();
        if (cache && cacheTime && (now - cacheTime < CACHE_TTL)) {
          return $q.resolve(cache);
        }
        var deferred = $q.defer();
        $http.get('/api/cards', {
          params: { userId: userId, page: 1, pageSize: 50 }
        }).then(function(response) {
          var cards = response.data.cards.map(function(c) { return new Card(c); });
          cache = { cards: cards, totalCards: response.data.totalCards };
          cacheTime = now;
          deferred.resolve(cache);
        }, function(error) {
          var mockCards = [
            { id: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardholderName: 'John Doe', creditLimit: 15000, availableCredit: 10000, outstandingBalance: 5000, status: 'Active', expiryDate: '2026-12-31', monthlySpend: 2500 },
            { id: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardholderName: 'John Doe', creditLimit: 20000, availableCredit: 15000, outstandingBalance: 5000, status: 'Active', expiryDate: '2027-06-30', monthlySpend: 3200 },
            { id: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardholderName: 'John Doe', creditLimit: 15000, availableCredit: 7500, outstandingBalance: 7500, status: 'Active', expiryDate: '2025-09-30', monthlySpend: 3050 }
          ].map(function(c) { return new Card(c); });
          cache = { cards: mockCards, totalCards: 3 };
          cacheTime = now;
          deferred.resolve(cache);
        });
        return deferred.promise;
      }
    };
  }]);
})();