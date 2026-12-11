(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .filter('categoryFilter', [function() {
      return function(items, selectedCategory, isTransaction) {
        if (!selectedCategory) {
          return items;
        }
        return items.filter(function(item) {
          if (isTransaction) {
            return item.category === selectedCategory;
          } else {
            return item.category === selectedCategory;
          }
        });
      };
    }]);
})();