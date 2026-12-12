(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('CategorizationService', [function() {
      const categoryKeywords = new Map([
        ['Food & Dining', ['restaurant', 'cafe', 'starbucks', 'mcdonalds', 'dining', 'food', 'pizza', 'burger', 'chipotle', 'subway']],
        ['Fuel', ['shell', 'bp', 'chevron', 'exxon', 'mobil', 'gas', 'fuel', 'petrol']],
        ['Shopping', ['amazon', 'walmart', 'target', 'bestbuy', 'costco', 'shopping', 'store', 'mall']],
        ['Travel', ['airline', 'hotel', 'marriott', 'hilton', 'expedia', 'uber', 'lyft', 'travel', 'flight']],
        ['Entertainment', ['netflix', 'spotify', 'theater', 'cinema', 'playstation', 'steam', 'entertainment', 'movie']],
        ['Utilities', ['electric', 'water', 'internet', 'gas company', 'utility', 'bill']],
        ['Healthcare', ['pharmacy', 'cvs', 'walgreens', 'medical', 'dental', 'hospital', 'doctor', 'healthcare']],
        ['Education', ['coursera', 'udemy', 'university', 'college', 'school', 'education', 'tuition']],
        ['Miscellaneous', ['post office', 'bank fee', 'atm', 'other', 'misc']]
      ]);
      this.categorize = function(transaction) {
        if (transaction.category) return transaction.category;
        const merchantLower = (transaction.merchantName || '').toLowerCase();
        const descLower = (transaction.description || '').toLowerCase();
        const searchText = merchantLower + ' ' + descLower;
        for (const [category, keywords] of categoryKeywords) {
          for (const keyword of keywords) {
            if (searchText.indexOf(keyword) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      };
    }]);
})();