(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('CategoryService', [function() {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getCategories = () => categories;
    this.isValidCategory = (category) => categories.includes(category);
    this.filterByCategory = (transactions, category) => {
      return transactions.filter(txn => txn.category === category);
    };
  }]);
})();