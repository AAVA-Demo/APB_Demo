(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsDataService', ['CategoryClassifier', AnalyticsDataService]);
  function AnalyticsDataService(CategoryClassifier) {
    var self = this;
    self.processTransactions = function(transactions) {
      var categoryMap = {};
      var monthlyMap = {};
      transactions.forEach(function(tx) {
        var category = tx.category || CategoryClassifier.classify(tx);
        if (!categoryMap[category]) {
          categoryMap[category] = {category: category, totalAmount: 0, transactionCount: 0, percentage: 0};
        }
        categoryMap[category].totalAmount += tx.amount;
        categoryMap[category].transactionCount++;
        var monthKey = formatMonth(tx.transactionDate);
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
        }
        monthlyMap[monthKey].totalSpend += tx.amount;
        if (!monthlyMap[monthKey].categoryBreakdown[category]) {
          monthlyMap[monthKey].categoryBreakdown[category] = {category: category, totalAmount: 0, transactionCount: 0, percentage: 0};
        }
        monthlyMap[monthKey].categoryBreakdown[category].totalAmount += tx.amount;
        monthlyMap[monthKey].categoryBreakdown[category].transactionCount++;
      });
      var totalSpend = 0;
      Object.keys(categoryMap).forEach(function(cat) {
        totalSpend += categoryMap[cat].totalAmount;
      });
      var categorySpending = [];
      Object.keys(categoryMap).forEach(function(cat) {
        var item = categoryMap[cat];
        item.percentage = totalSpend > 0 ? (item.totalAmount / totalSpend) * 100 : 0;
        categorySpending.push(item);
      });
      var monthlyTrends = [];
      Object.keys(monthlyMap).forEach(function(month) {
        var monthData = monthlyMap[month];
        var catBreakdown = [];
        Object.keys(monthData.categoryBreakdown).forEach(function(cat) {
          var item = monthData.categoryBreakdown[cat];
          item.percentage = monthData.totalSpend > 0 ? (item.totalAmount / monthData.totalSpend) * 100 : 0;
          catBreakdown.push(item);
        });
        monthData.categoryBreakdown = catBreakdown;
        monthlyTrends.push(monthData);
      });
      monthlyTrends.sort(function(a, b) {
        return new Date(a.month) - new Date(b.month);
      });
      return {
        categorySpending: categorySpending,
        monthlyTrends: monthlyTrends
      };
    };
    function formatMonth(date) {
      var d = new Date(date);
      var year = d.getFullYear();
      var month = ('0' + (d.getMonth() + 1)).slice(-2);
      return year + '-' + month;
    }
  }
})();