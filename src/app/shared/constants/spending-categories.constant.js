(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('SPENDING_CATEGORIES', [
      {key: 'FOOD_DINING', label: 'Food & Dining', color: '#FF6384'},
      {key: 'FUEL', label: 'Fuel', color: '#36A2EB'},
      {key: 'SHOPPING', label: 'Shopping', color: '#FFCE56'},
      {key: 'TRAVEL', label: 'Travel', color: '#4BC0C0'},
      {key: 'ENTERTAINMENT', label: 'Entertainment', color: '#9966FF'},
      {key: 'UTILITIES', label: 'Utilities', color: '#FF9F40'},
      {key: 'HEALTHCARE', label: 'Healthcare', color: '#FF6384'},
      {key: 'EDUCATION', label: 'Education', color: '#C9CBCF'},
      {key: 'MISCELLANEOUS', label: 'Miscellaneous', color: '#4BC0C0'}
    ]);
})();