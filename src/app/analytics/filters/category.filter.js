(function() {
  'use strict';
  angular.module('analyticsModule')
    .filter('categoryFilter', ['CategoryService', function(CategoryService) {
      return function(input) {
        if (!input) return '';
        return input;
      };
    }]);
})();