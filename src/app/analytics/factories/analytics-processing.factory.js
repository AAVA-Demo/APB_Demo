(function() {
  'use strict';
  angular.module('app.analytics').factory('AnalyticsProcessingFactory', ['$q', function($q) {
    var factory = {};
    factory.calculateTrends = function(categorizedData) {
      var deferred = $q.defer();
      var monthlyTrends = {};
      var categoryTotals = {};
      angular.forEach(categorizedData, function(txn) {
        var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
        }
        monthlyTrends[monthKey].totalSpend += txn.amount;
        if (!monthlyTrends[monthKey].categoryBreakdown[txn.category]) {
          monthlyTrends[monthKey].categoryBreakdown[txn.category] = 0;
        }
        monthlyTrends[monthKey].categoryBreakdown[txn.category] += txn.amount;
        if (!categoryTotals[txn.category]) {
          categoryTotals[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
        }
        categoryTotals[txn.category].totalAmount += txn.amount;
        categoryTotals[txn.category].transactionCount++;
      });
      var trends = [];
      angular.forEach(monthlyTrends, function(trend) {
        var breakdown = [];
        var total = trend.totalSpend;
        angular.forEach(trend.categoryBreakdown, function(amount, category) {
          breakdown.push({ category: category, amount: amount, percentage: ((amount / total) * 100).toFixed(2) });
        });
        trends.push({ month: trend.month, totalSpend: trend.totalSpend, categoryBreakdown: breakdown });
      });
      var insights = [];
      var grandTotal = 0;
      angular.forEach(categoryTotals, function(cat) {
        grandTotal += cat.totalAmount;
      });
      angular.forEach(categoryTotals, function(cat) {
        insights.push({
          category: cat.category,
          totalAmount: cat.totalAmount,
          transactionCount: cat.transactionCount,
          percentageOfTotal: ((cat.totalAmount / grandTotal) * 100).toFixed(2),
          trend: 'stable'
        });
      });
      setTimeout(function() {
        deferred.resolve({ monthlyTrends: trends, categoryInsights: insights });
      }, 300);
      return deferred.promise;
    };
    return factory;
  }]);
})();