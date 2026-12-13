(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategoryService', function() {
      const categories = [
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
      this.getCategories = function() {
        return categories;
      };
      this.validateCategory = function(category) {
        return categories.includes(category);
      };
    });
})();