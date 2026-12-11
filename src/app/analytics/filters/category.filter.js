(function() {
  'use strict';
  angular.module('app.analytics')
    .filter('categoryFilter', [function() {
      return function(items, selectedCategories) {
        if (!selectedCategories || selectedCategories.length === 0) {
          return items;
        }
        return items.filter(function(item) {
          return selectedCategories.indexOf(item.category) > -1;
        });
      };
    }]);
})();