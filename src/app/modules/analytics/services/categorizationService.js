(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('categorizationService', [function() {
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
      const categoryMap = {
        'restaurant': 'Food & Dining',
        'cafe': 'Food & Dining',
        'dining': 'Food & Dining',
        'food': 'Food & Dining',
        'gas': 'Fuel',
        'fuel': 'Fuel',
        'petrol': 'Fuel',
        'store': 'Shopping',
        'shop': 'Shopping',
        'mall': 'Shopping',
        'retail': 'Shopping',
        'airline': 'Travel',
        'hotel': 'Travel',
        'travel': 'Travel',
        'movie': 'Entertainment',
        'cinema': 'Entertainment',
        'entertainment': 'Entertainment',
        'electric': 'Utilities',
        'water': 'Utilities',
        'utility': 'Utilities',
        'internet': 'Utilities',
        'hospital': 'Healthcare',
        'clinic': 'Healthcare',
        'pharmacy': 'Healthcare',
        'medical': 'Healthcare',
        'school': 'Education',
        'university': 'Education',
        'education': 'Education'
      };
      this.categorize = function(transaction) {
        if (transaction.category) {
          return transaction;
        }
        const merchantLower = (transaction.merchantName || '').toLowerCase();
        for (const keyword in categoryMap) {
          if (merchantLower.includes(keyword)) {
            transaction.category = categoryMap[keyword];
            return transaction;
          }
        }
        transaction.category = 'Miscellaneous';
        return transaction;
      };
      this.getCategories = function() {
        return CATEGORIES;
      };
    }]);
})();