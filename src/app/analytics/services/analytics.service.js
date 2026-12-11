(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('AnalyticsService', [function() {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.processData = function(transactions) {
      var categorySpending = this.calculateCategorySpending(transactions);
      var monthlyTrends = this.calculateMonthlyTrends(transactions);
      return {
        categorySpending: categorySpending,
        monthlyTrends: monthlyTrends
      };
    };
    this.calculateCategorySpending = function(transactions) {
      var totals = {};
      var grandTotal = 0;
      categories.forEach(function(cat) {
        totals[cat] = { totalAmount: 0, transactionCount: 0 };
      });
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!totals[cat]) {
          totals[cat] = { totalAmount: 0, transactionCount: 0 };
        }
        totals[cat].totalAmount += txn.amount;
        totals[cat].transactionCount += 1;
        grandTotal += txn.amount;
      });
      var result = [];
      Object.keys(totals).forEach(function(cat) {
        result.push({
          category: cat,
          totalAmount: totals[cat].totalAmount,
          transactionCount: totals[cat].transactionCount,
          percentage: grandTotal > 0 ? (totals[cat].totalAmount / grandTotal * 100) : 0
        });
      });
      return result.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
    };
    this.calculateMonthlyTrends = function(transactions) {
      var monthlyData = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var key = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthlyData[key]) {
          monthlyData[key] = {
            month: date.toLocaleString('default', { month: 'short' }),
            year: date.getFullYear(),
            totalSpend: 0,
            transactions: []
          };
        }
        monthlyData[key].totalSpend += txn.amount;
        monthlyData[key].transactions.push(txn);
      });
      var result = [];
      Object.keys(monthlyData).sort().forEach(function(key) {
        var data = monthlyData[key];
        result.push({
          month: data.month,
          year: data.year,
          totalSpend: data.totalSpend,
          categoryBreakdown: []
        });
      });
      return result;
    };
  }]);
})();