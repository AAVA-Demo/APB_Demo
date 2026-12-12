(function() {
  'use strict';
  angular.module('app.transactions')
    .filter('maskCardNumber', function() {
      return function(cardNumber) {
        if (!cardNumber) return '';
        return '**** **** **** ' + cardNumber;
      };
    });
})();