(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('analyticsEngineService', ['categorizationService', function(categorizationService) {
      var service = this;
      service.processAnalytics = function(transactions) {
        var categorySpending = {};
        var monthlyTrends = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          var category = categorizationService.categorize(txn);
          txn.category = category;
          if (!categorySpending[category]) {
            categorySpending[category] = {category: category, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categorySpending[category].totalAmount += txn.amount;
          categorySpending[category].transactionCount += 1;
          totalSpend += txn.amount;
          var monthKey = txn.transactionDate.getFullYear() + '-' + (txn.transactionDate.getMonth() + 1);
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = {
              month: txn.transactionDate.toLocaleString('default', {month: 'short'}),
              year: txn.transactionDate.getFullYear(),
              totalSpend: 0,
              categoryBreakdown: {}
            };
          }
          monthlyTrends[monthKey].totalSpend += txn.amount;
          if (!monthlyTrends[monthKey].categoryBreakdown[category]) {
            monthlyTrends[monthKey].categoryBreakdown[category] = 0;
          }
          monthlyTrends[monthKey].categoryBreakdown[category] += txn.amount;
        });
        var categoryArray = [];
        var topCategory = '';
        var maxAmount = 0;
        for (var cat in categorySpending) {
          categorySpending[cat].percentage = ((categorySpending[cat].totalAmount / totalSpend) * 100).toFixed(1);
          categoryArray.push(categorySpending[cat]);
          if (categorySpending[cat].totalAmount > maxAmount) {
            maxAmount = categorySpending[cat].totalAmount;
            topCategory = cat;
          }
        }
        var monthlyArray = [];
        for (var monthKey in monthlyTrends) {
          var catBreakdownArray = [];
          for (var c in monthlyTrends[monthKey].categoryBreakdown) {
            catBreakdownArray.push({
              category: c,
              totalAmount: monthlyTrends[monthKey].categoryBreakdown[c],
              percentage: ((monthlyTrends[monthKey].categoryBreakdown[c] / monthlyTrends[monthKey].totalSpend) * 100).toFixed(1)
            });
          }
          monthlyTrends[monthKey].categoryBreakdown = catBreakdownArray;
          monthlyArray.push(monthlyTrends[monthKey]);
        }
        monthlyArray.sort(function(a, b) {
          return new Date(a.year, a.month) - new Date(b.year, b.month);
        });
        return {
          categorySpending: categoryArray,
          monthlyTrends: monthlyArray,
          totalSpend: totalSpend,
          topCategory: topCategory,
          dateRange: {
            start: transactions.length > 0 ? transactions[0].transactionDate : null,
            end: transactions.length > 0 ? transactions[transactions.length - 1].transactionDate : null
          }
        };
      };
    }]);
})();