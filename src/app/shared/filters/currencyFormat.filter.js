(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('currencyFormat', function() {
      return function(amount) {
        if (!amount && amount !== 0) return '';
        return '$' + parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
    });
})();