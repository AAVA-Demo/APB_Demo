(function() {
  'use strict';
  angular.module('creditCardApp').filter('maskCard', function() {
    return function(cardNumber) {
      if (!cardNumber) return '';
      return cardNumber;
    };
  });
})();