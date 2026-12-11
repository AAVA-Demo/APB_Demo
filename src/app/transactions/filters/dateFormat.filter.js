(function() {
  'use strict';
  angular.module('transactionManagement')
    .filter('dateFormat', function() {
      return function(isoDateString) {
        if (!isoDateString) return '';
        const date = new Date(isoDateString);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return date.toLocaleDateString('en-US', options);
      };
    })
    .filter('range', function() {
      return function(input, total) {
        total = parseInt(total);
        for (let i = 1; i <= total; i++) {
          input.push(i);
        }
        return input;
      };
    });
})();