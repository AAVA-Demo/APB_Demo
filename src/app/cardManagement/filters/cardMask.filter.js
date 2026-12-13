(function() {
  'use strict';
  angular.module('cardManagement.module')
    .filter('cardMask', function() {
      return function(input) {
        if (!input) return '';
        var last4 = input.slice(-4);
        return '**** **** **** ' + last4;
      };
    });
})();