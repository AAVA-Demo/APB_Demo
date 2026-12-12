(function() {
  'use strict';
  angular.module('creditCardApp').filter('categoryFilter', [function() {
    return function(input, category) {
      if (!input || !category) return input;
      return input.filter(function(item) {
        return item.category === category;
      });
    };
  }]);
})();