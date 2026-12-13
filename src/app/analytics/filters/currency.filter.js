(function() {
  'use strict';
  angular.module('app.analytics').filter('currency', [function() {
    return function(amount) {
      if (!amount) return '₹0.00';
      return '₹' + parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };
  }]);
})();