(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', CreditCardDataService);
  CreditCardDataService.$inject = ['$http', '$q', '$cacheFactory', 'API_CONFIG', 'AuthService'];
  function CreditCardDataService($http, $q, $cacheFactory, API_CONFIG, AuthService) {
    var cache = $cacheFactory('creditCardCache');
    var mockCards = [
      {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, currentMonthSpend: 8500, monthlySpend: 8500, expiryDate: '12/2025', status: 'Active'},
      {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'Mastercard', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, currentMonthSpend: 4200, monthlySpend: 4200, expiryDate: '06/2026', status: 'Active'},
      {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, currentMonthSpend: 12000, monthlySpend: 12000, expiryDate: '03/2027', status: 'Active'}
    ];
    this.getAllCards = function() {
      var deferred = $q.defer();
      var cached = cache.get('allCards');
      if (cached) {
        deferred.resolve(cached);
      } else {
        setTimeout(function() {
          cache.put('allCards', mockCards);
          deferred.resolve(mockCards);
        }, 300);
      }
      return deferred.promise;
    };
    this.getCardsByIds = function(cardIds) {
      var deferred = $q.defer();
      this.getAllCards().then(function(cards) {
        var filtered = cards.filter(function(card) {
          return cardIds.indexOf(card.cardId) !== -1;
        });
        deferred.resolve(filtered);
      });
      return deferred.promise;
    };
    this.getCardSpendAnalysis = function(cardId) {
      var deferred = $q.defer();
      var mockAnalysis = {
        cardId: cardId,
        monthlySpend: 8500,
        categoryBreakdown: {
          'Food & Dining': 2500,
          'Fuel': 1200,
          'Shopping': 2800,
          'Travel': 1000,
          'Entertainment': 500,
          'Utilities': 300,
          'Healthcare': 100,
          'Education': 0,
          'Miscellaneous': 100
        },
        transactionCount: 45
      };
      setTimeout(function() {
        deferred.resolve(mockAnalysis);
      }, 200);
      return deferred.promise;
    };
  }
})();