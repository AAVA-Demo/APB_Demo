(function() {
  'use strict';
  angular.module('creditCardApp').service('DataMaskingService', [function() {
    var self = this;
    self.maskCardData = function(cards) {
      return cards.map(function(card) {
        var maskedCard = angular.copy(card);
        if (maskedCard.cardNumber && maskedCard.cardNumber.length >= 4) {
          var last4 = maskedCard.cardNumber.slice(-4);
          maskedCard.cardNumber = '**** **** **** ' + last4;
        }
        return maskedCard;
      });
    };
  }]);
})();