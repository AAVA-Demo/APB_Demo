(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', [function() {
      const CATEGORIES = [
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
        return CATEGORIES;
      };
      this.getCategory = function(transaction) {
        if (transaction.category) {
          return transaction.category;
        }
        const merchantName = (transaction.merchantName || '').toLowerCase();
        if (merchantName.includes('restaurant') || merchantName.includes('cafe') || merchantName.includes('food')) {
          return 'Food & Dining';
        } else if (merchantName.includes('gas') || merchantName.includes('fuel') || merchantName.includes('petrol')) {
          return 'Fuel';
        } else if (merchantName.includes('shop') || merchantName.includes('store') || merchantName.includes('mall')) {
          return 'Shopping';
        } else if (merchantName.includes('airline') || merchantName.includes('hotel') || merchantName.includes('travel')) {
          return 'Travel';
        } else if (merchantName.includes('movie') || merchantName.includes('theater') || merchantName.includes('entertainment')) {
          return 'Entertainment';
        } else if (merchantName.includes('electric') || merchantName.includes('water') || merchantName.includes('utility')) {
          return 'Utilities';
        } else if (merchantName.includes('hospital') || merchantName.includes('clinic') || merchantName.includes('pharmacy')) {
          return 'Healthcare';
        } else if (merchantName.includes('school') || merchantName.includes('university') || merchantName.includes('education')) {
          return 'Education';
        } else {
          return 'Miscellaneous';
        }
      };
    }]);
})();