(function() {
  'use strict';
  angular.module('analyticsModule').filter('categoryFilter', [function() {
    return function(items, category) {
      if (!category) return items;
      return items.filter(function(item) {
        return item.category === category;
      });
    };
  }]);
})();