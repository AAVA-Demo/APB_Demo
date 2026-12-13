(function() {
  'use strict';
  angular.module('creditCardApp')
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