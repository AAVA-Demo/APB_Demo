(function() {
  'use strict';
  angular.module('analytics.module')
    .filter('currencyFormat', [function() {
      return function(value) {
        if (!value) return '$0';
        return '$' + parseFloat(value).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      };
    }]);
})();