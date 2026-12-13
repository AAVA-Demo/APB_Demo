(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['TransactionDataFactory', 'TransactionCategorizationService', '$q', function(TransactionDataFactory, TransactionCategorizationService, $q) {
    var self = this;
    self.getSpendingAnalytics = function(userId, dateRange) {
      var deferred = $q.defer();
      TransactionDataFactory.getTransactions({ userId: userId, from: dateRange.from, to: dateRange.to }).$promise.then(function(transactions) {
        var monthlyTrends = self.aggregateByMonth(transactions);
        var categoryBreakdown = self.aggregateByCategory(transactions);
        deferred.resolve({
          userId: userId,
          monthlyTrends: monthlyTrends,
          categoryBreakdown: categoryBreakdown,
          totalSpend: self.calculateTotalSpend(transactions),
          periodStart: dateRange.from,
          periodEnd: dateRange.to
        });
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.aggregateByMonth = function(transactions) {
      var monthlyMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var key = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthlyMap[key]) {
          monthlyMap[key] = { month: key, year: date.getFullYear(), totalSpend: 0, transactionCount: 0 };
        }
        monthlyMap[key].totalSpend += txn.amount;
        monthlyMap[key].transactionCount++;
      });
      return Object.values(monthlyMap).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };
    self.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, amount: 0 };
        }
        categoryMap[cat].amount += txn.amount;
        total += txn.amount;
      });
      return Object.values(categoryMap).map(function(item) {
        item.percentage = total > 0 ? (item.amount / total * 100).toFixed(2) : 0;
        return item;
      });
    };
    self.calculateTotalSpend = function(transactions) {
      return transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
    };
  }]);
})();