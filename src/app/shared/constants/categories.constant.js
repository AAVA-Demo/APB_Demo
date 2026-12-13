(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('CATEGORY_CONSTANTS', {
      FOOD_DINING: 'Food & Dining',
      FUEL: 'Fuel',
      SHOPPING: 'Shopping',
      TRAVEL: 'Travel',
      ENTERTAINMENT: 'Entertainment',
      UTILITIES: 'Utilities',
      HEALTHCARE: 'Healthcare',
      EDUCATION: 'Education',
      MISCELLANEOUS: 'Miscellaneous'
    })
    .constant('CATEGORY_PATTERNS', {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger', 'starbucks', 'mcdonald'],
      'Fuel': ['fuel', 'gas', 'petrol', 'shell', 'bp', 'exxon', 'chevron'],
      'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop', 'retail'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight', 'booking', 'airbnb'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game', 'theater', 'concert'],
      'Utilities': ['electric', 'water', 'internet', 'phone', 'utility', 'bill'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health', 'clinic'],
      'Education': ['school', 'university', 'course', 'tuition', 'book', 'education'],
      'Miscellaneous': []
    });
})();