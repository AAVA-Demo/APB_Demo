(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('customCurrency', ['$filter', function($filter) {
      return function(amount, symbol) {
        symbol = symbol || '$';
        return symbol + $filter('number')(amount, 2);
      };
    }]);
})();