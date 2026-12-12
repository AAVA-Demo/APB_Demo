(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .filter('categoryFilter', categoryFilter);
  function categoryFilter() {
    return function(category) {
      var categoryMap = {
        'Food & Dining': 'Food & Dining',
        'Fuel': 'Fuel',
        'Shopping': 'Shopping',
        'Travel': 'Travel',
        'Entertainment': 'Entertainment',
        'Utilities': 'Utilities',
        'Healthcare': 'Healthcare',
        'Education': 'Education',
        'Miscellaneous': 'Miscellaneous'
      };
      return categoryMap[category] || category;
    };
  }
})();