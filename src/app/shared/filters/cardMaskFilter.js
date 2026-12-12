(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('cardMask', cardMask);
  function cardMask() {
    return function(cardNumber) {
      if (!cardNumber) return '';
      var cleaned = cardNumber.replace(/\D/g, '');
      if (cleaned.length < 4) return cardNumber;
      var last4 = cleaned.slice(-4);
      return '**** **** **** ' + last4;
    };
  }
})();