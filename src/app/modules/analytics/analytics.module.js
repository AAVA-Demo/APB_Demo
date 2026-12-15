(function() {
  'use strict';
  angular.module('creditCard.analytics', [])
    .constant('CATEGORY_DEFINITIONS', [
      { id: 'food-dining', name: 'Food & Dining', color: '#FF6384' },
      { id: 'fuel', name: 'Fuel', color: '#36A2EB' },
      { id: 'shopping', name: 'Shopping', color: '#FFCE56' },
      { id: 'travel', name: 'Travel', color: '#4BC0C0' },
      { id: 'entertainment', name: 'Entertainment', color: '#9966FF' },
      { id: 'utilities', name: 'Utilities', color: '#FF9F40' },
      { id: 'healthcare', name: 'Healthcare', color: '#FF6384' },
      { id: 'education', name: 'Education', color: '#C9CBCF' },
      { id: 'miscellaneous', name: 'Miscellaneous', color: '#4BC0C0' }
    ]);
})();