(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryClassificationService', [function() {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];

    this.classifyTransactions = function(transactions) {
      var categoryMap = {};
      categories.forEach(function(cat) {
        categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
      });
      var total = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (categoryMap[cat]) {
          categoryMap[cat].totalAmount += txn.amount;
          categoryMap[cat].transactionCount += 1;
          total += txn.amount;
        }
      });
      var result = [];
      categories.forEach(function(cat) {
        if (categoryMap[cat].totalAmount > 0) {
          categoryMap[cat].percentage = total > 0 ? ((categoryMap[cat].totalAmount / total) * 100).toFixed(2) : 0;
          result.push(categoryMap[cat]);
        }
      });
      return result;
    };
  }]);
})();