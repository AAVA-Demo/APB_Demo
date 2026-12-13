(function() {
  'use strict';
  angular.module('creditCardApp').service('categoryService', ['$http', function($http) {
    var self = this;
    var categoryMap = {
      '5812': 'Food & Dining', '5814': 'Food & Dining',
      '5541': 'Fuel',
      '5999': 'Shopping', '5411': 'Shopping', '5310': 'Shopping',
      '4511': 'Travel', '4121': 'Travel',
      '7832': 'Entertainment', '5735': 'Entertainment',
      '4900': 'Utilities',
      '5912': 'Healthcare',
      '8299': 'Education',
      '9999': 'Miscellaneous'
    };
    self.categorizeTransactions = function(transactions) {
      return transactions.map(function(t) {
        if (!t.category) {
          t.category = categoryMap[t.merchantCode] || 'Miscellaneous';
        }
        return t;
      });
    };
    self.getCategories = function() {
      return ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    };
  }]);
})();