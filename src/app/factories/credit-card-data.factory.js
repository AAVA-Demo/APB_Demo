(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', '$cacheFactory', 'API_CONFIG', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q, $cacheFactory, API_CONFIG) {
    var cache = $cacheFactory('creditCardCache');
    var factory = {};
    factory.fetchAllCards = function() {
      var deferred = $q.defer();
      var cachedData = cache.get('allCards');
      if (cachedData) {
        deferred.resolve(cachedData);
        return deferred.promise;
      }
      $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards, {
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        var cards = response.data || factory._getMockCards();
        cache.put('allCards', cards);
        deferred.resolve(cards);
      }, function(error) {
        var mockCards = factory._getMockCards();
        cache.put('allCards', mockCards);
        deferred.resolve(mockCards);
      });
      return deferred.promise;
    };
    factory.getAllCards = factory.fetchAllCards;
    factory.getCardSpendSummary = function(cardId) {
      var deferred = $q.defer();
      var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardSummary.replace('{cardId}', cardId);
      $http.get(url, { timeout: API_CONFIG.timeout }).then(function(response) {
        deferred.resolve(response.data || factory._getMockCardSummary(cardId));
      }, function(error) {
        deferred.resolve(factory._getMockCardSummary(cardId));
      });
      return deferred.promise;
    };
    factory._getMockCards = function() {
      return [
        { cardId: 'C1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, currentBalance: 12500, availableCredit: 37500, dueDate: new Date('2024-02-15'), minimumDue: 1250, lastTransactionDate: new Date() },
        { cardId: 'C2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, currentBalance: 8500, availableCredit: 21500, dueDate: new Date('2024-02-20'), minimumDue: 850, lastTransactionDate: new Date() },
        { cardId: 'C3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 75000, currentBalance: 15000, availableCredit: 60000, dueDate: new Date('2024-02-25'), minimumDue: 1500, lastTransactionDate: new Date() },
        { cardId: 'C4', cardNumber: '**** **** **** 3456', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 40000, currentBalance: 5000, availableCredit: 35000, dueDate: new Date('2024-02-18'), minimumDue: 500, lastTransactionDate: new Date() },
        { cardId: 'C5', cardNumber: '**** **** **** 7890', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 60000, currentBalance: 20000, availableCredit: 40000, dueDate: new Date('2024-02-22'), minimumDue: 2000, lastTransactionDate: new Date() }
      ];
    };
    factory._getMockCardSummary = function(cardId) {
      return {
        cardId: cardId,
        currentMonthSpend: 4850,
        previousMonthSpend: 5200,
        utilizationPercentage: 25,
        topCategory: 'Shopping'
      };
    };
    return factory;
  }
})();