(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    var mockCards = [
      { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, currentMonthSpend: 1200, status: 'Active', cardHolderName: 'John Doe', expiryDate: '12/25', issuer: 'Bank A' },
      { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, currentMonthSpend: 1800, status: 'Active', cardHolderName: 'John Doe', expiryDate: '06/26', issuer: 'Bank B' },
      { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, availableCredit: 18000, outstandingAmount: 2000, currentMonthSpend: 900, status: 'Active', cardHolderName: 'John Doe', expiryDate: '03/27', issuer: 'Bank C' }
    ];
    return {
      getAllCards: function(userId) {
        return $q.resolve(mockCards);
      },
      getCardDetails: function(cardIds) {
        var filtered = mockCards.filter(function(c) { return cardIds.indexOf(c.cardId) !== -1; });
        return $q.resolve(filtered);
      }
    };
  }]);
})();