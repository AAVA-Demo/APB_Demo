(function() {
  'use strict';
  angular.module('creditCardApp').service('AggregationService', ['TransactionService', 'CategorizationService', '$q', function(TransactionService, CategorizationService, $q) {
    this.getAggregatedSpending = function(filters) {
      return TransactionService.fetchTransactions(filters).then(function(transactions) {
        const categoryMap = {};
        const monthlyMap = {};
        transactions.forEach(function(txn) {
          const category = txn.category || 'Miscellaneous';
          if (!categoryMap[category]) {
            categoryMap[category] = { categoryName: category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[category].totalAmount += txn.amount;
          categoryMap[category].transactionCount += 1;
          const date = new Date(txn.date);
          const monthYear = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthYear]) {
            monthlyMap[monthYear] = { monthYear: monthYear, totalAmount: 0, transactionCount: 0 };
          }
          monthlyMap[monthYear].totalAmount += txn.amount;
          monthlyMap[monthYear].transactionCount += 1;
        });
        const totalAmount = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        Object.keys(categoryMap).forEach(function(key) {
          categoryMap[key].percentage = totalAmount > 0 ? (categoryMap[key].totalAmount / totalAmount * 100).toFixed(2) : 0;
        });
        return {
          byCategory: Object.values(categoryMap),
          byMonth: Object.values(monthlyMap).sort(function(a, b) { return a.monthYear.localeCompare(b.monthYear); })
        };
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  AggregationService.$inject = ['TransactionService', 'CategorizationService', '$q'];
})();