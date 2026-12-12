(function() {
  'use strict';
  angular.module('analytics.module')
    .service('CategoryService', [function() {
      var categories = [
        { name: 'Food & Dining', color: '#FF6384' },
        { name: 'Fuel', color: '#36A2EB' },
        { name: 'Shopping', color: '#FFCE56' },
        { name: 'Travel', color: '#4BC0C0' },
        { name: 'Entertainment', color: '#9966FF' },
        { name: 'Utilities', color: '#FF9F40' },
        { name: 'Healthcare', color: '#FF6384' },
        { name: 'Education', color: '#C9CBCF' },
        { name: 'Miscellaneous', color: '#4BC0C0' }
      ];
      this.getCategories = function() {
        return categories;
      };
      this.getCategoryColor = function(categoryName) {
        var category = categories.find(function(cat) {
          return cat.name === categoryName;
        });
        return category ? category.color : '#CCCCCC';
      };
      this.validateCategories = function(transactions) {
        var validCategories = categories.map(function(cat) { return cat.name; });
        return transactions.filter(function(txn) {
          return validCategories.indexOf(txn.category) !== -1;
        });
      };
    }]);
})();