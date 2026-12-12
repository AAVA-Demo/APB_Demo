(function() {
  'use strict';
  angular.module('creditCardModule')
    .factory('secureCardStorageFactory', [function() {
      function maskCardNumber(cardNumber) {
        if (!cardNumber || cardNumber.length < 4) return '****';
        const last4 = cardNumber.slice(-4);
        return '**** **** **** ' + last4;
      }
      return {
        maskCardNumbers: function(cards) {
          return cards.map(function(card) {
            return angular.extend({}, card, {
              cardNumber: maskCardNumber(card.cardNumber)
            });
          });
        },
        encryptCardData: function(cardData) {
          return btoa(JSON.stringify(cardData));
        },
        decryptCardData: function(encryptedData) {
          try {
            return JSON.parse(atob(encryptedData));
          } catch (e) {
            return null;
          }
        }
      };
    }]);
})();