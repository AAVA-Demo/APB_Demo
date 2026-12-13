(function() {
  'use strict';
  angular.module('creditCardApp').service('AggregationService', ['CategoryService', function(CategoryService) {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = {
            category: txn.category,
            totalAmount: 0,
            transactionCount: 0,
            transactions: []
          };
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        categoryMap[txn.category].transactions.push(txn);
      });
      var result = Object.keys(categoryMap).map(function(cat) {
        return categoryMap[cat];
      });
      var total = result.reduce(function(sum, item) { return sum + item.totalAmount; }, 0);
      result.forEach(function(item) {
        item.percentage = total > 0 ? (item.totalAmount / total) * 100 : 0;
      });
      return result;
    };
    self.filterByCategory = function(transactions, category) {
      return transactions.filter(function(txn) {
        return txn.category === category;
      });
    };
  }]);
})();