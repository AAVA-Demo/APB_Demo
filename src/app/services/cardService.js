(function() {
  'use strict';
  angular.module('creditCardApp').service('cardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardCache');
    var mockCards = [
      {cardId: '1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardholderName: 'John Doe', expiryDate: '12/25', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, isActive: true},
      {cardId: '2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardholderName: 'John Doe', expiryDate: '06/26', creditLimit: 15000, availableCredit: 10000, outstandingAmount: 5000, monthlySpend: 1200, isActive: true},
      {cardId: '3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardholderName: 'John Doe', expiryDate: '03/27', creditLimit: 15000, availableCredit: 10149.25, outstandingAmount: 4850.75, monthlySpend: 1150.75, isActive: true}
    ];
    var mockAnalysis = {
      '1': {cardId: '1', currentMonthSpend: 2500, previousMonthSpend: 2200, spendTrend: 'up', topCategories: [{category: 'Shopping', amount: 800}, {category: 'Food & Dining', amount: 600}]},
      '2': {cardId: '2', currentMonthSpend: 1200, previousMonthSpend: 1400, spendTrend: 'down', topCategories: [{category: 'Fuel', amount: 500}, {category: 'Utilities', amount: 400}]},
      '3': {cardId: '3', currentMonthSpend: 1150.75, previousMonthSpend: 1100, spendTrend: 'up', topCategories: [{category: 'Travel', amount: 450}, {category: 'Entertainment', amount: 350}]}
    };
    this.getAllCards = function() {
      var cached = cache.get('allCards');
      if (cached) {
        return $q.resolve(cached);
      }
      var deferred = $q.defer();
      setTimeout(function() {
        cache.put('allCards', mockCards);
        deferred.resolve(angular.copy(mockCards));
      }, 100);
      return deferred.promise;
    };
    this.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        deferred.resolve(card ? angular.copy(card) : null);
      }, 100);
      return deferred.promise;
    };
    this.getCardSpendAnalysis = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockAnalysis[cardId] || {}));
      }, 150);
      return deferred.promise;
    };
  }]);
})();