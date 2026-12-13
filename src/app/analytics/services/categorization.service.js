(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('categorizationService', [function() {
      var self = this;
      var categoryRules = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'grocery', 'supermarket'],
        'Fuel': ['gas', 'fuel', 'petrol', 'diesel'],
        'Shopping': ['store', 'mall', 'shop', 'online', 'ecommerce'],
        'Travel': ['airline', 'hotel', 'travel', 'booking', 'uber', 'taxi'],
        'Entertainment': ['cinema', 'movie', 'theater', 'entertainment', 'netflix'],
        'Utilities': ['electric', 'water', 'gas bill', 'internet', 'phone'],
        'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health'],
        'Education': ['school', 'college', 'university', 'course', 'education'],
        'Miscellaneous': []
      };
      
      self.categorize = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || txn.category === '') {
            txn.category = self.detectCategory(txn.merchant);
          }
          return txn;
        });
      };
      
      self.detectCategory = function(merchant) {
        if (!merchant) return 'Miscellaneous';
        var lowerMerchant = merchant.toLowerCase();
        
        for (var category in categoryRules) {
          var keywords = categoryRules[category];
          for (var i = 0; i < keywords.length; i++) {
            if (lowerMerchant.indexOf(keywords[i]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      };
    }]);
})();