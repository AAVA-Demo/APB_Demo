(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('customCurrency', ['$filter', function($filter) {
      return function(input, symbol) {
        symbol = symbol || '$';
        if (input === null || input === undefined) {
          return symbol + '0.00';
        }
        return symbol + $filter('number')(input, 2);
      };
    }]);
})();