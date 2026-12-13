(function() {
  'use strict';
  angular.module('app.analytics')
    .service('CategoryService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategories = function() {
        return categories;
      };
      this.calculateCategorySpending = function(transactions) {
        var categoryMap = {};
        var totalSpending = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {
              categoryName: txn.category,
              totalAmount: 0,
              transactionCount: 0,
              percentage: 0,
              monthlyTrend: []
            };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount += 1;
          totalSpending += txn.amount;
        });
        var categoryBreakdown = [];
        for (var cat in categoryMap) {
          categoryMap[cat].percentage = totalSpending > 0 ? (categoryMap[cat].totalAmount / totalSpending) * 100 : 0;
          categoryBreakdown.push(categoryMap[cat]);
        }
        return {
          totalSpending: totalSpending,
          categoryBreakdown: categoryBreakdown,
          topCategory: categoryBreakdown.length > 0 ? categoryBreakdown.reduce(function(a, b) {
            return a.totalAmount > b.totalAmount ? a : b;
          }).categoryName : ''
        };
      };
      this.calculateMonthlyTrends = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {
              month: monthKey,
              totalAmount: 0,
              categoryData: {}
            };
          }
          monthMap[monthKey].totalAmount += txn.amount;
          if (!monthMap[monthKey].categoryData[txn.category]) {
            monthMap[monthKey].categoryData[txn.category] = 0;
          }
          monthMap[monthKey].categoryData[txn.category] += txn.amount;
        });
        var trends = [];
        for (var month in monthMap) {
          trends.push(monthMap[month]);
        }
        trends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return trends;
      };
    }]);
})();