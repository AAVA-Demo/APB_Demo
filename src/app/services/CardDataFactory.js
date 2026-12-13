(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDataFactory', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
    var cache = $cacheFactory('cardDataCache');
    var factory = {};
    factory.fetchUserCards = function(userId) {
      var cacheKey = 'userCards_' + userId;
      var cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $q.resolve([
        {cardId: 'card001', userId: userId, cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, availableCredit: 8749.50, outstandingBalance: 1250.50, currentSpend: 1250.50, expiryDate: '12/25', status: 'Active', isDefault: true},
        {cardId: 'card002', userId: userId, cardNumber: '**** **** **** 5678', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, availableCredit: 12659.25, outstandingBalance: 2340.75, currentSpend: 2340.75, expiryDate: '08/26', status: 'Active', isDefault: false},
        {cardId: 'card003', userId: userId, cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 8000, availableCredit: 7110.00, outstandingBalance: 890.00, currentSpend: 890.00, expiryDate: '03/27', status: 'Active', isDefault: false}
      ]).then(function(data) {
        cache.put(cacheKey, data);
        return data;
      });
    };
    return factory;
  }]);
})();