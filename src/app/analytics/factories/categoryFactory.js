(function() {
  'use strict';
  angular.module('creditCard.analytics').factory('CategoryFactory', ['CATEGORIES', function(CATEGORIES) {
    return {
      getCategories: function() {
        return CATEGORIES;
      },
      getCategoryMap: function() {
        const map = {};
        CATEGORIES.forEach(function(cat) {
          map[cat] = cat;
        });
        return map;
      }
    };
  }]);
})();