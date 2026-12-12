(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('AnalyticsProcessingService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
      var self = this;
      self.getSpendingInsights = function(startDate, endDate) {
        var deferred = $q.defer();
        TransactionDataFactory.getTransactions({from: startDate, to: endDate}).$promise
          .then(function(transactions) {
            var categorized = CategorizationService.categorizeTransactions(transactions);
            var categorySpending = self.aggregateByCategory(categorized);
            var monthlyTrends = self.aggregateByMonth(categorized);
            var totalSpend = 0;
            angular.forEach(categorySpending, function(cat) {
              totalSpend += cat.totalAmount;
            });
            angular.forEach(categorySpending, function(cat) {
              cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
            });
            var analyticsViewModel = {
              categorySpending: categorySpending,
              monthlyTrends: monthlyTrends,
              totalSpend: totalSpend,
              periodStart: startDate,
              periodEnd: endDate
            };
            deferred.resolve(analyticsViewModel);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        angular.forEach(transactions, function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {
              category: txn.category,
              totalAmount: 0,
              transactionCount: 0,
              percentage: 0
            };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
        });
        var result = [];
        angular.forEach(categoryMap, function(val) {
          result.push(val);
        });
        return result;
      };
      self.aggregateByMonth = function(transactions) {
        var monthMap = {};
        angular.forEach(transactions, function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {
              month: monthKey,
              totalSpend: 0,
              categoryBreakdown: {}
            };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = {
              category: txn.category,
              totalAmount: 0,
              transactionCount: 0
            };
          }
          monthMap[monthKey].categoryBreakdown[txn.category].totalAmount += txn.amount;
          monthMap[monthKey].categoryBreakdown[txn.category].transactionCount++;
        });
        var result = [];
        angular.forEach(monthMap, function(val) {
          var breakdown = [];
          angular.forEach(val.categoryBreakdown, function(cat) {
            breakdown.push(cat);
          });
          val.categoryBreakdown = breakdown;
          result.push(val);
        });
        result.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return result;
      };
    }]);
})();