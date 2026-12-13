(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .factory('TransactionCategorizationFactory', [function() {
      const categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      return {
        getCategories: function() {
          return categories;
        },
        validateCategory: function(category) {
          return categories.indexOf(category) !== -1;
        },
        getCategoryMetadata: function(category) {
          const metadata = {
            'Food & Dining': {icon: 'glyphicon-cutlery', color: '#FF6384'},
            'Fuel': {icon: 'glyphicon-oil', color: '#36A2EB'},
            'Shopping': {icon: 'glyphicon-shopping-cart', color: '#FFCE56'},
            'Travel': {icon: 'glyphicon-plane', color: '#4BC0C0'},
            'Entertainment': {icon: 'glyphicon-film', color: '#9966FF'},
            'Utilities': {icon: 'glyphicon-flash', color: '#FF9F40'},
            'Healthcare': {icon: 'glyphicon-heart', color: '#FF6384'},
            'Education': {icon: 'glyphicon-book', color: '#C9CBCF'},
            'Miscellaneous': {icon: 'glyphicon-tag', color: '#4BC0C0'}
          };
          return metadata[category] || {icon: 'glyphicon-tag', color: '#CCCCCC'};
        }
      };
    }]);
})();