(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
    var cache = $cacheFactory('creditCardCache');
    var factory = {};
    factory.fetchAllCards = function() {
      var cacheKey = 'allCards';
      var cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $q.resolve([
        {cardId: 'card001', cardNumber: '**** **** **** 1234', spend: 1250.50, limit: 10000, outstanding: 1250.50, cardType: 'Visa', issuer: 'Chase'},
        {cardId: 'card002', cardNumber: '**** **** **** 5678', spend: 2340.75, limit: 15000, outstanding: 2340.75, cardType: 'Mastercard', issuer: 'Citi'},
        {cardId: 'card003', cardNumber: '**** **** **** 9012', spend: 890.00, limit: 8000, outstanding: 890.00, cardType: 'Amex', issuer: 'American Express'}
      ]).then(function(data) {
        cache.put(cacheKey, data);
        return data;
      });
    };
    return factory;
  }]);
})();