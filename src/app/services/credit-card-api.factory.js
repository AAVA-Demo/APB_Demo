(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardAPI', ['$http', '$q', function($http, $q) {
    var mockCards = [
      { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 5000, currentBalance: 1200, availableCredit: 3800, status: 'Active' },
      { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', issuer: 'Citi', creditLimit: 8000, currentBalance: 2500, availableCredit: 5500, status: 'Active' },
      { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 10000, currentBalance: 3000, availableCredit: 7000, status: 'Active' }
    ];
    var mockTransactions = [
      { id: 't1', cardId: 'card1', amount: 150, date: '2024-01-15', description: 'Starbucks Coffee', merchantName: 'Starbucks' },
      { id: 't2', cardId: 'card1', amount: 200, date: '2024-01-20', description: 'Shell Gas Station', merchantName: 'Shell' },
      { id: 't3', cardId: 'card2', amount: 300, date: '2024-01-18', description: 'Amazon Purchase', merchantName: 'Amazon' },
      { id: 't4', cardId: 'card3', amount: 450, date: '2024-01-22', description: 'Delta Airlines', merchantName: 'Delta' },
      { id: 't5', cardId: 'card1', amount: 75, date: '2024-01-25', description: 'Netflix Subscription', merchantName: 'Netflix' },
      { id: 't6', cardId: 'card2', amount: 120, date: '2024-01-28', description: 'Walmart Shopping', merchantName: 'Walmart' }
    ];
    return {
      getAllCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockCards));
        }, 500);
        return deferred.promise;
      },
      getTransactions: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockTransactions));
        }, 500);
        return deferred.promise;
      },
      getCardBalances: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          var balances = mockCards.map(function(c) {
            return { cardId: c.cardId, currentBalance: c.currentBalance, availableCredit: c.availableCredit };
          });
          deferred.resolve(balances);
        }, 300);
        return deferred.promise;
      }
    };
  }]);
})();