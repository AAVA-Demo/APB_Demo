(function() {
  'use strict';
  angular.module('analyticsModule').factory('CategorizationFactory', [function() {
    var categoryKeywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['petrol', 'fuel', 'gas', 'diesel'],
      'Shopping': ['mall', 'store', 'shop', 'clothing', 'electronics'],
      'Travel': ['airline', 'flight', 'hotel', 'taxi', 'uber', 'train'],
      'Entertainment': ['cinema', 'movie', 'theatre', 'concert', 'game'],
      'Utilities': ['electric', 'water', 'gas', 'internet', 'phone'],
      'Healthcare': ['hospital', 'clinic', 'pharmacy', 'doctor', 'medical'],
      'Education': ['school', 'college', 'course', 'tuition', 'book'],
      'Miscellaneous': ['misc', 'general', 'other']
    };
    return {
      categorize: function(description) {
        var desc = (description || '').toLowerCase();
        for (var category in categoryKeywords) {
          var keywords = categoryKeywords[category];
          for (var i = 0; i < keywords.length; i++) {
            if (desc.indexOf(keywords[i]) > -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      }
    };
  }]);
})();