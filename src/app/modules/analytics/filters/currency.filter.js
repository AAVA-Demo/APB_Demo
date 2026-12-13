(function() {
  'use strict';
  angular.module('app.analytics')
    .filter('currencyFilter', function() {
      return function(input, symbol) {
        symbol = symbol || '$';
        if (isNaN(input)) {
          return input;
        }
        return symbol + parseFloat(input).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
    });
})();