(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TrendAnalysisService', TrendAnalysisService);
  function TrendAnalysisService() {
    var service = {
      calculateCategorySpend: calculateCategorySpend,
      calculateMonthlyTrends: calculateMonthlyTrends
    };
    return service;
    function calculateCategorySpend(transactions) {
      var categoryMap = {};
      var totalSpend = 0;
      transactions.forEach(function(transaction) {
        var category = transaction.category || 'Miscellaneous';
        var amount = transaction.amount || 0;
        if (!categoryMap[category]) {
          categoryMap[category] = { category: category, totalSpend: 0, transactionCount: 0 };
        }
        categoryMap[category].totalSpend += amount;
        categoryMap[category].transactionCount++;
        totalSpend += amount;
      });
      var categoryArray = [];
      for (var cat in categoryMap) {
        var data = categoryMap[cat];
        data.percentage = totalSpend > 0 ? (data.totalSpend / totalSpend) * 100 : 0;
        categoryArray.push(data);
      }
      return categoryArray;
    }
    function calculateMonthlyTrends(transactions) {
      var monthMap = {};
      transactions.forEach(function(transaction) {
        var date = new Date(transaction.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
        }
        monthMap[monthKey].totalSpend += transaction.amount || 0;
        monthMap[monthKey].transactions.push(transaction);
      });
      var monthArray = [];
      for (var month in monthMap) {
        var data = monthMap[month];
        data.categoryBreakdown = calculateCategorySpend(data.transactions);
        delete data.transactions;
        monthArray.push(data);
      }
      monthArray.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      return monthArray;
    }
  }
})();