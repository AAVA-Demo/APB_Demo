(function() {
  'use strict';
  angular.module('creditCardModule').service('CardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardCache');
    var mockCards = [
      { cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, outstandingAmount: 25000, monthlySpend: 15000, dueDate: new Date('2024-02-15'), status: 'Active', issuerBank: 'HDFC Bank' },
      { cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 150000, currentBalance: 45000, availableCredit: 105000, outstandingAmount: 45000, monthlySpend: 20000, dueDate: new Date('2024-02-20'), status: 'Active', issuerBank: 'ICICI Bank' },
      { cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 250000, currentBalance: 32320, availableCredit: 172450, outstandingAmount: 32320, monthlySpend: 10230.50, dueDate: new Date('2024-02-25'), status: 'Active', issuerBank: 'American Express' }
    ];
    this.getAllCards = function() {
      var cachedCards = cache.get('allCards');
      if (cachedCards) {
        return $q.resolve(cachedCards);
      }
      var deferred = $q.defer();
      setTimeout(function() {
        cache.put('allCards', mockCards);
        deferred.resolve(angular.copy(mockCards));
      }, 200);
      return deferred.promise;
    };
    this.getCardById = function(cardId) {
      var cachedCard = cache.get('card_' + cardId);
      if (cachedCard) {
        return $q.resolve(cachedCard);
      }
      var deferred = $q.defer();
      setTimeout(function() {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          cache.put('card_' + cardId, card);
          deferred.resolve(angular.copy(card));
        } else {
          deferred.reject('Card not found');
        }
      }, 100);
      return deferred.promise;
    };
    this.registerCard = function(cardData) {
      var deferred = $q.defer();
      setTimeout(function() {
        var newCard = angular.extend({}, cardData, {
          cardId: 'C' + (mockCards.length + 1).toString().padStart(3, '0'),
          status: 'Active'
        });
        mockCards.push(newCard);
        cache.remove('allCards');
        deferred.resolve(newCard);
      }, 300);
      return deferred.promise;
    };
  }]);
})();