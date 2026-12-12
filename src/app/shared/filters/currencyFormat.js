(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('currencyFormat', currencyFormat);
  function currencyFormat() {
    return function(input) {
      if (!input) return '₹0.00';
      return '₹' + parseFloat(input).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };
  }
})();