(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', 'API_CONFIG', 'SessionService', function($http, $q, API_CONFIG, SessionService) {
      var self = this;
      var cache = null;
      var cacheTime = null;
      var CACHE_TTL = 300000;

      self.getAllCards = function() {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_TTL)) {
          return $q.resolve(cache);
        }
        var mockCards = [
          {
            cardId: 'card001',
            cardName: 'Platinum Rewards',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 12000,
            dueDate: new Date('2026-02-15').toISOString(),
            status: 'Active'
          },
          {
            cardId: 'card002',
            cardName: 'Gold Cashback',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            creditLimit: 30000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 6500,
            dueDate: new Date('2026-02-20').toISOString(),
            status: 'Active'
          },
          {
            cardId: 'card003',
            cardName: 'Travel Elite',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 100000,
            availableCredit: 85000,
            outstandingAmount: 15000,
            monthlySpend: 10000,
            dueDate: new Date('2026-02-10').toISOString(),
            status: 'Active'
          }
        ];
        cache = mockCards;
        cacheTime = Date.now();
        return $q.resolve(mockCards);
      };
    }]);
})();