(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('AnalyticsEngineService', ['$q', 'TransactionDataFactory', 'CategoryClassificationService', function($q, TransactionDataFactory, CategoryClassificationService) {
      const self = this;
      self.getSpendingInsights = function() {
        return TransactionDataFactory.fetchTransactions()
          .then(function(transactions) {
            return CategoryClassificationService.validateCategories(transactions);
          })
          .then(function(validatedTransactions) {
            const processed = self.processTransactions(validatedTransactions);
            return {
              categorySpending: processed.categorySpending,
              monthlyTrends: processed.monthlyTrends,
              topCategory: processed.topCategory,
              totalTransactions: validatedTransactions.length,
              rawTransactions: validatedTransactions
            };
          });
      };
      self.processTransactions = function(transactions) {
        const categoryMap = {};
        const monthMap = {};
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = {category: cat, amount: 0, transactionCount: 0};
          }
          categoryMap[cat].amount += txn.amount;
          categoryMap[cat].transactionCount += 1;
          const month = txn.transactionDate.substring(0, 7);
          if (!monthMap[month]) {
            monthMap[month] = {month: month, totalSpend: 0, categoryBreakdown: {}};
          }
          monthMap[month].totalSpend += txn.amount;
          if (!monthMap[month].categoryBreakdown[cat]) {
            monthMap[month].categoryBreakdown[cat] = 0;
          }
          monthMap[month].categoryBreakdown[cat] += txn.amount;
        });
        const totalSpend = transactions.reduce(function(sum, txn) {
          return sum + txn.amount;
        }, 0);
        const categorySpending = Object.keys(categoryMap).map(function(key) {
          const item = categoryMap[key];
          item.percentage = totalSpend > 0 ? (item.amount / totalSpend) * 100 : 0;
          return item;
        });
        const monthlyTrends = Object.keys(monthMap).map(function(key) {
          return monthMap[key];
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        const topCategory = categorySpending.reduce(function(max, item) {
          return item.amount > (max.amount || 0) ? item : max;
        }, {}).category || 'N/A';
        return {categorySpending: categorySpending, monthlyTrends: monthlyTrends, topCategory: topCategory};
      };
    }]);
})();