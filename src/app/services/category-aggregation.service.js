(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryAggregationService', CategoryAggregationService);
  function CategoryAggregationService() {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.aggregateByCategory = aggregateByCategory;
    function aggregateByCategory(transactions) {
      var categoryMap = {};
      categories.forEach(function(cat) {
        categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
      });
      var total = 0;
      transactions.forEach(function(txn) {
        if (categoryMap[txn.category]) {
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        }
      });
      var result = [];
      categories.forEach(function(cat) {
        categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalAmount / total * 100).toFixed(2) : 0;
        result.push(categoryMap[cat]);
      });
      return result;
    }
  }
})();