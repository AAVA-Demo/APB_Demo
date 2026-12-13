(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .filter('categoryFilter', [function() {
      return function(items, selectedCategory) {
        if (!selectedCategory) {
          return items;
        }
        return items.filter(function(item) {
          return item.category === selectedCategory;
        });
      };
    }]);
})();