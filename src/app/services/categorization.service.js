(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      const merchantCodeMap = {
        '5812': 'Food & Dining',
        '5541': 'Fuel',
        '5311': 'Shopping',
        '4511': 'Travel',
        '7832': 'Entertainment',
        '4900': 'Utilities',
        '8011': 'Healthcare',
        '8220': 'Education'
      };
      this.categorize = function(transactions) {
        return transactions.map(function(t) {
          const category = merchantCodeMap[t.merchantCode] || 'Miscellaneous';
          return angular.extend({}, t, { category: category });
        });
      };
    }]);
})();