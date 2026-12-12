(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .filter('categoryFilter', [categoryFilter]);
  function categoryFilter() {
    return function(items, category) {
      if (!category || category === 'all') {
        return items;
      }
      return items.filter(function(item) {
        return item.category === category;
      });
    };
  }
})();