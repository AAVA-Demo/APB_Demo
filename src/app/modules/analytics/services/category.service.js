(function() {
  'use strict';
  angular.module('analyticsModule').service('CategoryService', [function() {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    const categoryMap = {
      '5812': 'Food & Dining', '5814': 'Food & Dining', '5541': 'Fuel', '5542': 'Fuel',
      '5311': 'Shopping', '5411': 'Shopping', '4511': 'Travel', '3000': 'Travel',
      '7832': 'Entertainment', '7929': 'Entertainment', '4900': 'Utilities',
      '8011': 'Healthcare', '8211': 'Education'
    };
    this.classifyTransactions = (transactions) => {
      return transactions.map(txn => {
        const category = categoryMap[txn.merchantCategoryCode] || 'Miscellaneous';
        return Object.assign({}, txn, { category });
      });
    };
    this.getCategories = () => CATEGORIES;
  }]);
})();