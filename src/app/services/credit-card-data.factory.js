(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 30000;

    function getCards() {
      var now = new Date().getTime();
      if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
        return $q.resolve(cache);
      }
      return $http.get('/api/cards').then(function(response) {
        cache = response.data;
        cacheTime = now;
        return cache;
      }).catch(function(error) {
        if (cache) {
          return cache;
        }
        return getMockCards();
      });
    }

    function getMockCards() {
      return [
        {
          cardId: 'card-001',
          cardNumber: '**** **** **** 1234',
          cardType: 'Visa',
          creditLimit: 5000,
          availableCredit: 3200,
          outstandingAmount: 1800,
          monthlySpend: 1200
        },
        {
          cardId: 'card-002',
          cardNumber: '**** **** **** 5678',
          cardType: 'MasterCard',
          creditLimit: 10000,
          availableCredit: 7500,
          outstandingAmount: 2500,
          monthlySpend: 1800
        },
        {
          cardId: 'card-003',
          cardNumber: '**** **** **** 9012',
          cardType: 'Visa',
          creditLimit: 15000,
          availableCredit: 12000,
          outstandingAmount: 3000,
          monthlySpend: 2500
        }
      ];
    }

    return {
      getCards: getCards
    };
  }]);
})();