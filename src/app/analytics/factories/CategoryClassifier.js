(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('CategoryClassifier', [CategoryClassifier]);
  function CategoryClassifier() {
    var rules = [
      {keywords: ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'], category: 'Food & Dining'},
      {keywords: ['gas', 'fuel', 'petrol', 'diesel'], category: 'Fuel'},
      {keywords: ['mall', 'store', 'shop', 'retail', 'amazon', 'flipkart'], category: 'Shopping'},
      {keywords: ['airline', 'hotel', 'travel', 'booking', 'flight'], category: 'Travel'},
      {keywords: ['movie', 'theater', 'entertainment', 'netflix', 'spotify'], category: 'Entertainment'},
      {keywords: ['electric', 'water', 'utility', 'bill', 'internet'], category: 'Utilities'},
      {keywords: ['hospital', 'clinic', 'pharmacy', 'medical', 'health'], category: 'Healthcare'},
      {keywords: ['school', 'university', 'education', 'course', 'tuition'], category: 'Education'}
    ];
    return {
      classify: function(transaction) {
        var merchant = (transaction.merchantName || '').toLowerCase();
        var description = (transaction.description || '').toLowerCase();
        var text = merchant + ' ' + description;
        for (var i = 0; i < rules.length; i++) {
          var rule = rules[i];
          for (var j = 0; j < rule.keywords.length; j++) {
            if (text.indexOf(rule.keywords[j]) !== -1) {
              return rule.category;
            }
          }
        }
        return 'Miscellaneous';
      }
    };
  }
})();