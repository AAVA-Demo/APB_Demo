(function() {
  'use strict';
  angular.module('creditCardApp').service('dataMaskingService', [function() {
    this.maskCardNumbers = function(cards) {
      return cards.map(function(card) {
        const cardCopy = angular.copy(card);
        if (cardCopy.cardNumber && cardCopy.cardNumber.length >= 4) {
          const lastFour = cardCopy.cardNumber.slice(-4);
          cardCopy.maskedCardNumber = '**** **** **** ' + lastFour;
        } else {
          cardCopy.maskedCardNumber = '**** **** **** ****';
        }
        return cardCopy;
      });
    };
    this.maskCardNumber = function(cardNumber) {
      if (cardNumber && cardNumber.length >= 4) {
        const lastFour = cardNumber.slice(-4);
        return '**** **** **** ' + lastFour;
      }
      return '**** **** **** ****';
    };
  }]);
})();