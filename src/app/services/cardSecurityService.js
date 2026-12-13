(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardSecurityService', [function() {
      this.maskCardNumbers = function(cards) {
        return cards.map(card => {
          const masked = angular.copy(card);
          if (masked.cardNumber && masked.cardNumber.length >= 4) {
            const last4 = masked.cardNumber.slice(-4);
            masked.cardNumber = `**** **** **** ${last4}`;
          }
          return masked;
        });
      };
      this.maskCardNumber = function(cardNumber) {
        if (cardNumber && cardNumber.length >= 4) {
          const last4 = cardNumber.slice(-4);
          return `**** **** **** ${last4}`;
        }
        return cardNumber;
      };
    }]);
})();