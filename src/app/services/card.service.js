(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', function($http, $q) {
      var cache = {};
      var CACHE_TTL = 60000;
      function maskCardNumber(num) {
        if (!num) return '****';
        var str = num.toString();
        return '**** **** **** ' + str.slice(-4);
      }
      this.getCards = function(userId) {
        var cacheKey = 'cards_' + userId;
        if (cache[cacheKey] && (Date.now() - cache[cacheKey].timestamp < CACHE_TTL)) {
          return $q.resolve(cache[cacheKey].data);
        }
        return $http.get('/api/cards?userId=' + userId).then(function(response) {
          var cards = response.data.map(function(c) {
            c.cardNumber = maskCardNumber(c.cardNumber);
            return c;
          });
          cache[cacheKey] = { data: cards, timestamp: Date.now() };
          return cards;
        }).catch(function() {
          var mockCards = [
            { cardId: 'c1', cardNumber: '4532123456781234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, status: 'Active', expiryDate: '2026-12-31' },
            { cardId: 'c2', cardNumber: '5412345678901234', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 25000, outstandingAmount: 5000, monthlySpend: 3200, status: 'Active', expiryDate: '2027-06-30' },
            { cardId: 'c3', cardNumber: '378282246310005', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 53000, outstandingAmount: 22000, monthlySpend: 12000, status: 'Active', expiryDate: '2025-11-30' }
          ].map(function(c) {
            c.cardNumber = maskCardNumber(c.cardNumber);
            return c;
          });
          cache[cacheKey] = { data: mockCards, timestamp: Date.now() };
          return mockCards;
        });
      };
      this.getCardDetails = function(cardId) {
        return $http.get('/api/cards/' + cardId + '/details').then(function(response) {
          response.data.cardNumber = maskCardNumber(response.data.cardNumber);
          return response.data;
        }).catch(function() {
          var mockDetail = {
            cardId: cardId,
            cardNumber: maskCardNumber('4532123456781234'),
            cardHolderName: 'John Doe',
            cardType: 'Visa',
            creditLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500,
            status: 'Active',
            expiryDate: '2026-12-31',
            spendAnalysis: [
              { month: '2024-01', totalSpend: 7200, transactionCount: 45, categoryBreakdown: [{ category: 'Food & Dining', amount: 2500 }, { category: 'Shopping', amount: 3200 }, { category: 'Fuel', amount: 1500 }] },
              { month: '2024-02', totalSpend: 8100, transactionCount: 52, categoryBreakdown: [{ category: 'Food & Dining', amount: 2800 }, { category: 'Shopping', amount: 3500 }, { category: 'Fuel', amount: 1800 }] },
              { month: '2024-03', totalSpend: 8500, transactionCount: 48, categoryBreakdown: [{ category: 'Food & Dining', amount: 3000 }, { category: 'Shopping', amount: 3700 }, { category: 'Fuel', amount: 1800 }] }
            ]
          };
          return mockDetail;
        });
      };
    }]);
})();