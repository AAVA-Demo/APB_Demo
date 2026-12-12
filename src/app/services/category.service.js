(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', CategoryService);
  CategoryService.$inject = [];
  function CategoryService() {
    const service = {
      categorize: categorize
    };
    const categoryRules = [
      { keywords: ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'], category: 'Food & Dining' },
      { keywords: ['fuel', 'gas', 'petrol', 'diesel'], category: 'Fuel' },
      { keywords: ['shop', 'store', 'mall', 'retail', 'amazon', 'flipkart'], category: 'Shopping' },
      { keywords: ['flight', 'hotel', 'travel', 'booking', 'airline'], category: 'Travel' },
      { keywords: ['movie', 'cinema', 'entertainment', 'netflix', 'spotify'], category: 'Entertainment' },
      { keywords: ['electric', 'water', 'utility', 'bill', 'internet', 'phone'], category: 'Utilities' },
      { keywords: ['hospital', 'clinic', 'pharmacy', 'health', 'medical'], category: 'Healthcare' },
      { keywords: ['school', 'college', 'education', 'course', 'tuition'], category: 'Education' }
    ];
    return service;
    function categorize(transaction) {
      if (transaction.category) {
        return transaction.category;
      }
      const description = (transaction.description || '').toLowerCase();
      const merchantName = (transaction.merchantName || '').toLowerCase();
      const text = description + ' ' + merchantName;
      for (let i = 0; i < categoryRules.length; i++) {
        const rule = categoryRules[i];
        for (let j = 0; j < rule.keywords.length; j++) {
          if (text.indexOf(rule.keywords[j]) !== -1) {
            return rule.category;
          }
        }
      }
      return 'Miscellaneous';
    }
  }
})();