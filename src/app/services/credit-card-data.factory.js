(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    const cache = { data: null, timestamp: null, ttl: 60000 };

    function fetchCards() {
      if (cache.data && (Date.now() - cache.timestamp < cache.ttl)) {
        return $q.resolve(cache.data);
      }
      return $http.get(API_BASE + '/cards').then(response => {
        cache.data = response.data;
        cache.timestamp = Date.now();
        return response.data;
      }).catch(() => {
        return getMockCards();
      });
    }

    function fetchAllCards() {
      return fetchCards();
    }

    function getMockCards() {
      return [
        { cardId: 'C001', cardType: 'Visa', cardNumber: '**** **** **** 1234', creditLimit: 50000, availableBalance: 35000, outstandingAmount: 15000, currentBalance: 15000, monthlySpend: 12000 },
        { cardId: 'C002', cardType: 'MasterCard', cardNumber: '**** **** **** 5678', creditLimit: 100000, availableBalance: 70000, outstandingAmount: 30000, currentBalance: 30000, monthlySpend: 25000 },
        { cardId: 'C003', cardType: 'Amex', cardNumber: '**** **** **** 9012', creditLimit: 75000, availableBalance: 50000, outstandingAmount: 25000, currentBalance: 25000, monthlySpend: 18000 }
      ];
    }

    return {
      fetchCards: fetchCards,
      fetchAllCards: fetchAllCards
    };
  }]);
})();