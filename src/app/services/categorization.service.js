(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', [function() {
    const categoryRules = [
      { keywords: ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'], category: 'Food & Dining' },
      { keywords: ['gas', 'fuel', 'petrol', 'station'], category: 'Fuel' },
      { keywords: ['shopping', 'mall', 'store', 'retail', 'electronics', 'grocery'], category: 'Shopping' },
      { keywords: ['flight', 'hotel', 'travel', 'booking', 'airline'], category: 'Travel' },
      { keywords: ['movie', 'theater', 'concert', 'entertainment', 'tickets'], category: 'Entertainment' },
      { keywords: ['electricity', 'water', 'utility', 'bill'], category: 'Utilities' },
      { keywords: ['hospital', 'pharmacy', 'healthcare', 'medical', 'doctor'], category: 'Healthcare' },
      { keywords: ['course', 'education', 'school', 'university', 'tuition'], category: 'Education' }
    ];

    this.categorizeTransactions = function(transactions) {
      return transactions.map(txn => {
        const merchant = (txn.merchant || '').toLowerCase();
        let category = 'Miscellaneous';
        for (let rule of categoryRules) {
          if (rule.keywords.some(kw => merchant.includes(kw))) {
            category = rule.category;
            break;
          }
        }
        txn.category = category;
        return txn;
      });
    };
  }]);
})();