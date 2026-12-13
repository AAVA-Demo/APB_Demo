(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('currencyFormat', ['$filter', function($filter) {
      return function(input) {
        if (isNaN(input)) return input;
        return $filter('currency')(input, '$', 2);
      };
    }]);
})();