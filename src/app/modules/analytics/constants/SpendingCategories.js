(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .constant('SPENDING_CATEGORIES', [
      'Food & Dining',
      'Fuel',
      'Shopping',
      'Travel',
      'Entertainment',
      'Utilities',
      'Healthcare',
      'Education',
      'Miscellaneous'
    ]);
})();