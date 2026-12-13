(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      var self = this;
      var categories = [
        'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment',
        'Utilities', 'Healthcare', 'Education', 'Miscellaneous'
      ];
      self.categorizeTransaction = function(transaction) {
        if (transaction.category) {
          return transaction.category;
        }
        var merchant = (transaction.merchant || '').toLowerCase();
        if (merchant.includes('restaurant') || merchant.includes('cafe')) return 'Food & Dining';
        if (merchant.includes('gas') || merchant.includes('fuel')) return 'Fuel';
        if (merchant.includes('shop') || merchant.includes('store')) return 'Shopping';
        if (merchant.includes('airline') || merchant.includes('hotel')) return 'Travel';
        if (merchant.includes('movie') || merchant.includes('theater')) return 'Entertainment';
        if (merchant.includes('electric') || merchant.includes('water')) return 'Utilities';
        if (merchant.includes('hospital') || merchant.includes('pharmacy')) return 'Healthcare';
        if (merchant.includes('school') || merchant.includes('university')) return 'Education';
        return 'Miscellaneous';
      };
      self.getCategories = function() {
        return categories;
      };
    }]);
})();