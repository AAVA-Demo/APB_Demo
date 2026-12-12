(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['CategoryClassificationService', function(CategoryClassificationService) {
    this.aggregateByCategory = function(classifiedTransactions) {
      const categoryMap = {};
      const totalAmount = classifiedTransactions.reduce((sum, tx) => sum + tx.amount, 0);
      classifiedTransactions.forEach(tx => {
        if (!categoryMap[tx.category]) {
          categoryMap[tx.category] = {
            category: tx.category,
            totalAmount: 0,
            transactionCount: 0,
            percentage: 0
          };
        }
        categoryMap[tx.category].totalAmount += tx.amount;
        categoryMap[tx.category].transactionCount += 1;
      });
      const categorySpending = Object.values(categoryMap);
      categorySpending.forEach(cat => {
        cat.percentage = totalAmount > 0 ? ((cat.totalAmount / totalAmount) * 100).toFixed(2) : 0;
      });
      return categorySpending;
    };
  }]);
})();