(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('AnalyticsService', ['TransactionDataService', 'CategorizationService', '$q', function(TransactionDataService, CategorizationService, $q) {
      var self = this;
      self.loadAnalytics = function(dateRange) {
        var deferred = $q.defer();
        TransactionDataService.fetchTransactions(dateRange)
          .then(function(transactions) {
            var categorized = CategorizationService.categorizeTransactions(transactions);
            var categorySpendData = self.aggregateByCategory(categorized);
            var monthlyTrendData = self.aggregateByMonth(categorized);
            deferred.resolve({
              categorySpendData: categorySpendData,
              monthlyTrendData: monthlyTrendData
            });
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var result = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100) : 0;
          return cat;
        });
        return result;
      };
      self.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
        });
        var result = Object.keys(monthMap).map(function(key) {
          var month = monthMap[key];
          var categoryBreakdown = Object.keys(month.categoryBreakdown).map(function(cat) {
            return { category: cat, totalAmount: month.categoryBreakdown[cat] };
          });
          return {
            month: month.month,
            totalSpend: month.totalSpend,
            categoryBreakdown: categoryBreakdown
          };
        });
        return result.sort(function(a, b) { return a.month.localeCompare(b.month); });
      };
    }]);
})();