(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsService', ['$q', 'categorizationFactory', function($q, categorizationFactory) {
    this.analyzeSpending = function(transactions) {
      var deferred = $q.defer();
      var categorized = categorizationFactory.categorizeTransactions(transactions);
      var categoryMap = {};
      var monthlyMap = {};
      var totalSpend = 0;
      categorized.forEach(function(txn) {
        totalSpend += txn.amount;
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = { month: monthKey, totalSpend: 0, categoryWiseSpend: {} };
        }
        monthlyMap[monthKey].totalSpend += txn.amount;
        if (!monthlyMap[monthKey].categoryWiseSpend[txn.category]) {
          monthlyMap[monthKey].categoryWiseSpend[txn.category] = 0;
        }
        monthlyMap[monthKey].categoryWiseSpend[txn.category] += txn.amount;
      });
      var categoryBreakdown = Object.values(categoryMap).map(function(cat) {
        cat.percentageOfTotal = ((cat.totalAmount / totalSpend) * 100).toFixed(2);
        return cat;
      });
      var monthlyTrends = Object.values(monthlyMap).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      var analytics = {
        userId: 'user123',
        period: new Date().toISOString().slice(0, 7),
        categoryBreakdown: categoryBreakdown,
        monthlyTrends: monthlyTrends,
        totalSpend: totalSpend
      };
      deferred.resolve(analytics);
      return deferred.promise;
    };
  }]);
})();