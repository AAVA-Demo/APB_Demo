(function() {
  'use strict';
  angular.module('creditCardApp').service('cardDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var self = this;
    var mockCards = [
      {cardId: 'C001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', bankName: 'Chase Bank', cardType: 'Visa', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, currentMonthSpend: 1200, lastUpdated: new Date()},
      {cardId: 'C002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', bankName: 'Citi Bank', cardType: 'MasterCard', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, currentMonthSpend: 1800, lastUpdated: new Date()},
      {cardId: 'C003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', bankName: 'Amex', cardType: 'Amex', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, currentMonthSpend: 2500, lastUpdated: new Date()}
    ];
    self.getAllCards = function(userId) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockCards));
      }, 300);
      return deferred.promise;
    };
    self.getCardsByIds = function(cardIds) {
      var deferred = $q.defer();
      var filtered = mockCards.filter(function(card) {
        return cardIds.indexOf(card.cardId) !== -1;
      });
      setTimeout(function() {
        deferred.resolve(angular.copy(filtered));
      }, 300);
      return deferred.promise;
    };
    self.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      var card = mockCards.find(function(c) { return c.cardId === cardId; });
      if (card) {
        var details = angular.copy(card);
        details.monthlyTrends = [
          {month: '2024-01', totalSpend: 1100, transactionCount: 15},
          {month: '2024-02', totalSpend: 1300, transactionCount: 18},
          {month: '2024-03', totalSpend: details.currentMonthSpend, transactionCount: 20}
        ];
        setTimeout(function() {
          deferred.resolve(details);
        }, 300);
      } else {
        deferred.reject('Card not found');
      }
      return deferred.promise;
    };
    self.getMonthlyTrends = function(cardId) {
      return self.getCardDetails(cardId).then(function(details) {
        return details.monthlyTrends;
      });
    };
  }]);
})();