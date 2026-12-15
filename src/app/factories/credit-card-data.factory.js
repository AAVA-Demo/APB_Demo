(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      var cache = $cacheFactory('creditCardCache');
      var mockCards = [
        {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', balance: 2500, creditLimit: 10000, availableCredit: 7500, status: 'active', expiryDate: '12/2025'},
        {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', balance: 1200, creditLimit: 5000, availableCredit: 3800, status: 'active', expiryDate: '06/2026'},
        {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', balance: 800, creditLimit: 8000, availableCredit: 7200, status: 'active', expiryDate: '09/2024'}
      ];
      return {
        getAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve({data: mockCards});
          }, 300);
          return deferred.promise;
        },
        getUserCards: function() {
          var cached = cache.get('userCards');
          if (cached) {
            return $q.resolve({data: cached});
          }
          var deferred = $q.defer();
          setTimeout(function() {
            cache.put('userCards', mockCards);
            deferred.resolve({data: mockCards});
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();