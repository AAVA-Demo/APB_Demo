(function() {
  'use strict';
  angular.module('analytics.module')
    .service('CategorizationService', [CategorizationService]);
  function CategorizationService() {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    const categoryRules = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'swiggy', 'zomato', 'uber eats'],
      'Fuel': ['petrol', 'diesel', 'fuel', 'gas station', 'hp', 'iocl', 'bharat petroleum'],
      'Shopping': ['amazon', 'flipkart', 'mall', 'store', 'shop', 'retail'],
      'Travel': ['airline', 'flight', 'hotel', 'uber', 'ola', 'taxi', 'bus', 'train'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'prime', 'hotstar', 'spotify', 'game'],
      'Utilities': ['electricity', 'water', 'gas', 'internet', 'mobile', 'phone bill'],
      'Healthcare': ['hospital', 'clinic', 'pharmacy', 'medicine', 'doctor', 'health'],
      'Education': ['school', 'college', 'university', 'course', 'tuition', 'books']
    };
    this.categorizeTransactions = function(transactions) {
      return transactions.map(function(txn) {
        if (txn.category) {
          return txn;
        }
        const description = (txn.description || '').toLowerCase();
        const merchantName = (txn.merchantName || '').toLowerCase();
        const text = description + ' ' + merchantName;
        let category = 'Miscellaneous';
        for (const cat in categoryRules) {
          const keywords = categoryRules[cat];
          for (let i = 0; i < keywords.length; i++) {
            if (text.indexOf(keywords[i]) > -1) {
              category = cat;
              break;
            }
          }
          if (category !== 'Miscellaneous') {
            break;
          }
        }
        txn.category = category;
        return txn;
      });
    };
  }
})();