(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsService', ['transactionDataFactory', '$q', function(transactionDataFactory, $q) {
    this.getSpendingAnalytics = function(dateRange) {
      const deferred = $q.defer();
      transactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
        const categorySpending = {};
        const monthlyTrends = [];
        const monthMap = {};
        transactions.forEach(function(txn) {
          if (!categorySpending[txn.category]) {
            categorySpending[txn.category] = 0;
          }
          categorySpending[txn.category] += txn.amount;
          const txnDate = new Date(txn.date);
          const monthKey = txnDate.getFullYear() + '-' + (txnDate.getMonth() + 1);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, spend: 0 };
          }
          monthMap[monthKey].spend += txn.amount;
        });
        for (const key in monthMap) {
          monthlyTrends.push(monthMap[key]);
        }
        monthlyTrends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        const totalSpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        const analyticsSummary = {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends,
          totalSpend: totalSpend,
          transactionCount: transactions.length
        };
        deferred.resolve(analyticsSummary);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();