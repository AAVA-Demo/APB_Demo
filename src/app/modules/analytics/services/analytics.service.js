(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', ['AnalyticsApiFactory', 'TransactionDataService', '$q', function(AnalyticsApiFactory, TransactionDataService, $q) {
      var self = this;
      self.getSpendingAnalytics = function(months) {
        var deferred = $q.defer();
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - months);
        var dateRange = {
          start: startDate.toISOString(),
          end: endDate.toISOString()
        };
        TransactionDataService.getTransactions('user-001', dateRange).then(
          function(transactions) {
            var analytics = self.aggregateData(transactions, startDate, endDate);
            deferred.resolve(analytics);
          },
          function(error) {
            deferred.reject(error);
          }
        );
        return deferred.promise;
      };
      self.aggregateData = function(transactions, startDate, endDate) {
        var categorySpending = {};
        var monthlyTrends = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          totalSpend += txn.amount;
          if (!categorySpending[txn.category]) {
            categorySpending[txn.category] = {category: txn.category, amount: 0, transactionCount: 0, percentage: 0};
          }
          categorySpending[txn.category].amount += txn.amount;
          categorySpending[txn.category].transactionCount++;
          var month = txn.transactionDate.substring(0, 7);
          if (!monthlyTrends[month]) {
            monthlyTrends[month] = {month: month, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyTrends[month].totalSpend += txn.amount;
          if (!monthlyTrends[month].categoryBreakdown[txn.category]) {
            monthlyTrends[month].categoryBreakdown[txn.category] = {category: txn.category, amount: 0, transactionCount: 0, percentage: 0};
          }
          monthlyTrends[month].categoryBreakdown[txn.category].amount += txn.amount;
          monthlyTrends[month].categoryBreakdown[txn.category].transactionCount++;
        });
        Object.keys(categorySpending).forEach(function(cat) {
          categorySpending[cat].percentage = (categorySpending[cat].amount / totalSpend) * 100;
        });
        Object.keys(monthlyTrends).forEach(function(month) {
          var monthTotal = monthlyTrends[month].totalSpend;
          Object.keys(monthlyTrends[month].categoryBreakdown).forEach(function(cat) {
            monthlyTrends[month].categoryBreakdown[cat].percentage = (monthlyTrends[month].categoryBreakdown[cat].amount / monthTotal) * 100;
          });
          monthlyTrends[month].categoryBreakdown = Object.values(monthlyTrends[month].categoryBreakdown);
        });
        return {
          userId: 'user-001',
          periodStart: startDate.toISOString(),
          periodEnd: endDate.toISOString(),
          totalSpend: totalSpend,
          categorySpending: Object.values(categorySpending),
          monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          })
        };
      };
    }]);
})();