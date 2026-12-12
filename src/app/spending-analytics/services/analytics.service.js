(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('AnalyticsService', ['$q', 'TransactionDataFactory', 'CategoryClassificationService', function($q, TransactionDataFactory, CategoryClassificationService) {
      this.getSpendingAnalytics = function(dateRange) {
        var deferred = $q.defer();
        TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
          var categoryBreakdown = CategoryClassificationService.classifyAndAggregate(transactions);
          var monthlyTrends = calculateMonthlyTrends(transactions);
          var summary = {
            monthlyTrends: monthlyTrends,
            categoryBreakdown: categoryBreakdown,
            totalTransactions: transactions.length,
            dateRange: dateRange || {startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)), endDate: new Date()}
          };
          deferred.resolve(summary);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      function calculateMonthlyTrends(transactions) {
        var monthlyData = {};
        transactions.forEach(function(txn) {
          var monthKey = new Date(txn.transactionDate).toLocaleString('default', {month: 'short', year: 'numeric'});
          monthlyData[monthKey] = (monthlyData[monthKey] || 0) + txn.amount;
        });
        return Object.keys(monthlyData).map(function(month) {
          return {month: month, totalSpend: monthlyData[month]};
        }).sort(function(a, b) {
          return new Date(a.month) - new Date(b.month);
        });
      }
    }]);
})();