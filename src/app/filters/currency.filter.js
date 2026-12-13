(function() {
  'use strict';
  angular.module('creditCardApp').filter('customCurrency', ['$filter', function($filter) {
    return function(amount) {
      return $filter('currency')(amount, '$', 2);
    };
  }]);
})();