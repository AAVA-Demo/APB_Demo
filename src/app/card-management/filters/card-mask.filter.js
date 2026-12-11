(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').filter('cardMask', [function() {
    return function(cardNumber) {
      if (!cardNumber) return '';
      var cleaned = cardNumber.toString().replace(/\s/g, '');
      if (cleaned.length < 4) return '****';
      var lastFour = cleaned.slice(-4);
      return '**** **** **** ' + lastFour;
    };
  }]);
})();