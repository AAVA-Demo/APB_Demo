(function() {
  'use strict';
  angular.module('analytics')
    .service('categorizationService', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];

      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || categories.indexOf(txn.category) === -1) {
            txn.category = categorizeMerchant(txn.merchantName);
          }
          return txn;
        });
      };

      function categorizeMerchant(merchantName) {
        var lower = merchantName.toLowerCase();
        if (lower.includes('restaurant') || lower.includes('cafe') || lower.includes('food')) return 'Food & Dining';
        if (lower.includes('gas') || lower.includes('fuel') || lower.includes('petrol')) return 'Fuel';
        if (lower.includes('shop') || lower.includes('store') || lower.includes('mall')) return 'Shopping';
        if (lower.includes('airline') || lower.includes('hotel') || lower.includes('travel')) return 'Travel';
        if (lower.includes('movie') || lower.includes('theater') || lower.includes('entertainment')) return 'Entertainment';
        if (lower.includes('electric') || lower.includes('water') || lower.includes('utility')) return 'Utilities';
        if (lower.includes('hospital') || lower.includes('clinic') || lower.includes('pharmacy')) return 'Healthcare';
        if (lower.includes('school') || lower.includes('university') || lower.includes('education')) return 'Education';
        return 'Miscellaneous';
      }
    }]);
})();