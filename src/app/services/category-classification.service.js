(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryClassificationService', [function() {
    const CATEGORIES = [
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
    this.classifyTransactions = function(transactionArray) {
      return transactionArray.map(tx => {
        if (!tx.category || CATEGORIES.indexOf(tx.category) === -1) {
          tx.category = 'Miscellaneous';
        }
        return tx;
      });
    };
    this.getCategories = function() {
      return CATEGORIES;
    };
  }]);
})();