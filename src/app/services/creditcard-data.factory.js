(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$cacheFactory', '$q', 'API_CONFIG', function($http, $cacheFactory, $q, API_CONFIG) {
      var cache = $cacheFactory('creditCardCache');
      var CACHE_KEY = 'allCards';
      var CACHE_TTL = 300000;
      return {
        getCards: function() {
          var deferred = $q.defer();
          var cachedData = cache.get(CACHE_KEY);
          if (cachedData && cachedData.timestamp && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
            deferred.resolve(cachedData.data);
            return deferred.promise;
          }
          $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
            .then(function(response) {
              var mockData = [
                {cardId: 'c1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 10000, currentBalance: 3500, outstandingAmount: 3500, monthlySpend: 1200, isActive: true},
                {cardId: 'c2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 15000, currentBalance: 5000, outstandingAmount: 5000, monthlySpend: 2000, isActive: true},
                {cardId: 'c3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, outstandingAmount: 8000, monthlySpend: 3500, isActive: true}
              ];
              cache.put(CACHE_KEY, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            })
            .catch(function(error) {
              var mockData = [
                {cardId: 'c1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 10000, currentBalance: 3500, outstandingAmount: 3500, monthlySpend: 1200, isActive: true},
                {cardId: 'c2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 15000, currentBalance: 5000, outstandingAmount: 5000, monthlySpend: 2000, isActive: true},
                {cardId: 'c3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, outstandingAmount: 8000, monthlySpend: 3500, isActive: true}
              ];
              cache.put(CACHE_KEY, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            });
          return deferred.promise;
        },
        getAllCards: function() {
          return this.getCards();
        },
        clearCache: function() {
          cache.remove(CACHE_KEY);
        }
      };
    }]);
})();