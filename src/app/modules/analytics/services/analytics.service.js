(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['TransactionFactory', 'CategoryService', 'ChartDataService', '$q', function(TransactionFactory, CategoryService, ChartDataService, $q) {
    this.getSpendingAnalytics = (filter) => {
      return TransactionFactory.getTransactions(filter.userId, { startDate: filter.startDate, endDate: filter.endDate })
        .then(transactions => {
          const categorized = CategoryService.classifyTransactions(transactions);
          const filtered = filter.categories && filter.categories.length > 0
            ? categorized.filter(txn => filter.categories.includes(txn.category))
            : categorized;
          const categoryMap = {};
          filtered.forEach(txn => {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
            }
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
          });
          const categorySpending = Object.values(categoryMap);
          const totalSpend = categorySpending.reduce((sum, cs) => sum + cs.totalAmount, 0);
          categorySpending.forEach(cs => cs.percentage = totalSpend > 0 ? (cs.totalAmount / totalSpend * 100).toFixed(2) : 0);
          const chartData = ChartDataService.prepareChartData(categorySpending);
          return { transactions: filtered, categorySpending, chartData };
        });
    };
  }]);
})();