(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionCategorizationService', [function() {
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
      this.categorizeTransaction = function(transaction) {
        return transaction.category || 'Miscellaneous';
      };
    }]);
})();