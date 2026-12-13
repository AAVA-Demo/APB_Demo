(function() {
  'use strict';
  angular.module('app.analytics')
    .service('CategorizationService', ['TransactionService', function(TransactionService) {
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
        if (transaction.category) {
          return transaction.category;
        }
        const merchant = transaction.merchant.toLowerCase();
        if (merchant.includes('restaurant') || merchant.includes('cafe')) return 'Food & Dining';
        if (merchant.includes('gas') || merchant.includes('fuel')) return 'Fuel';
        if (merchant.includes('store') || merchant.includes('shop')) return 'Shopping';
        if (merchant.includes('airline') || merchant.includes('hotel')) return 'Travel';
        if (merchant.includes('movie') || merchant.includes('entertainment')) return 'Entertainment';
        if (merchant.includes('electric') || merchant.includes('water')) return 'Utilities';
        if (merchant.includes('hospital') || merchant.includes('pharmacy')) return 'Healthcare';
        if (merchant.includes('school') || merchant.includes('university')) return 'Education';
        return 'Miscellaneous';
      };
    }]);
})();