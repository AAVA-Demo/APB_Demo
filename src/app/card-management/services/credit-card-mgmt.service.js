(function() {
  'use strict';
  angular.module('cardManagementModule').service('CreditCardMgmtService', ['$http', '$q', 'CreditCard', function($http, $q, CreditCard) {
    var self = this;
    var mockCards = [
      { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, cardHolderName: 'John Doe' },
      { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, cardHolderName: 'John Doe' },
      { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, availableCredit: 85000, outstandingAmount: 15000, cardHolderName: 'John Doe' }
    ];
    self.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          deferred.resolve(new CreditCard(card));
        } else {
          deferred.reject('Card not found');
        }
      }, 300);
      return deferred.promise;
    };
  }]);
})();