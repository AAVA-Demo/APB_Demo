(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendingAggregationService', ['TransactionCategorizationService', '$q', function(TransactionCategorizationService, $q) {
    var self = this;
    self.getCategoryWiseSpending = function(month) {
      return TransactionCategorizationService.fetchTransactions(month).then(function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, amount: 0, transactionCount: 0};
          }
          categoryMap[txn.category].amount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categoryBreakdown = Object.keys(categoryMap).map(function(cat) {
          var item = categoryMap[cat];
          item.percentageOfTotal = totalSpend > 0 ? (item.amount / totalSpend * 100).toFixed(1) : 0;
          return item;
        });
        var monthlyTrend = [
          {month: '2024-10', amount: 3800},
          {month: '2024-11', amount: 4200},
          {month: '2024-12', amount: 4481.25}
        ];
        return {
          userId: 'user123',
          month: month,
          categoryBreakdown: categoryBreakdown,
          totalSpend: totalSpend,
          monthlyTrend: monthlyTrend
        };
      });
    };
  }]);
})();