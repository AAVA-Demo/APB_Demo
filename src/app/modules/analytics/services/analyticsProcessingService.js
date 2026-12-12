(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('analyticsProcessingService', ['categoryClassificationService', '$q', function(categoryClassificationService, $q) {
      var self = this;
      self.aggregateByCategoryAndMonth = function(transactions) {
        var categoryMap = {};
        var monthMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          totalSpend += txn.amount;
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0, color: self.getCategoryColor(txn.category)};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0, color: self.getCategoryColor(txn.category)};
          }
          monthMap[monthKey].categoryBreakdown[txn.category].totalAmount += txn.amount;
          monthMap[monthKey].categoryBreakdown[txn.category].transactionCount++;
        });
        var categorySpending = Object.values(categoryMap);
        categorySpending.forEach(function(cat) {
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
        });
        var monthlyTrends = Object.keys(monthMap).sort().map(function(key) {
          var month = monthMap[key];
          month.categoryBreakdown = Object.values(month.categoryBreakdown);
          return month;
        });
        var topCategory = categorySpending.reduce(function(max, cat) {
          return cat.totalAmount > max.totalAmount ? cat : max;
        }, {totalAmount: 0, category: 'None'});
        return {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends,
          totalSpend: totalSpend,
          topCategory: topCategory.category
        };
      };
      self.getCategoryColor = function(category) {
        var colors = {
          'Food & Dining': '#FF6384',
          'Fuel': '#36A2EB',
          'Shopping': '#FFCE56',
          'Travel': '#4BC0C0',
          'Entertainment': '#9966FF',
          'Utilities': '#FF9F40',
          'Healthcare': '#FF6384',
          'Education': '#C9CBCF',
          'Miscellaneous': '#4BC0C0'
        };
        return colors[category] || '#CCCCCC';
      };
    }]);
})();