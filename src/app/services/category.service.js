(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('categoryService', ['$q', function($q) {
      var categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      this.getCategoryDefinitions = function() {
        return $q.resolve(categories);
      };
    }]);
})();