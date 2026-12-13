(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('currencyFormat', [function() {
      return function(input) {
        if (isNaN(input) || input === null || input === undefined) {
          return '$0';
        }
        return '$' + parseFloat(input).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
    }]);
})();