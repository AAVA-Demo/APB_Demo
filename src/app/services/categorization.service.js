(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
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

      const merchantCategoryMap = {
        'starbucks': 'Food & Dining',
        'mcdonald': 'Food & Dining',
        'dominos': 'Food & Dining',
        'shell': 'Fuel',
        'hp petrol': 'Fuel',
        'indian oil': 'Fuel',
        'amazon': 'Shopping',
        'flipkart': 'Shopping',
        'myntra': 'Shopping',
        'uber': 'Travel',
        'ola': 'Travel',
        'air india': 'Travel',
        'netflix': 'Entertainment',
        'pvr': 'Entertainment',
        'electricity': 'Utilities',
        'water': 'Utilities',
        'apollo': 'Healthcare',
        'coursera': 'Education',
        'udemy': 'Education'
      };

      this.categorize = function(transaction) {
        if (transaction.category) {
          return transaction.category;
        }
        const merchantLower = transaction.merchantName.toLowerCase();
        for (let key in merchantCategoryMap) {
          if (merchantLower.includes(key)) {
            return merchantCategoryMap[key];
          }
        }
        return 'Miscellaneous';
      };

      this.getCategories = function() {
        return categories;
      };
    }]);
})();