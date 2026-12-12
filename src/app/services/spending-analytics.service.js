(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendingAnalyticsService', ['TransactionCategorizationService', '$q', 'SpendingCategoryModel', SpendingAnalyticsService]);
  function SpendingAnalyticsService(TransactionCategorizationService, $q, SpendingCategoryModel) {
    var self = this;
    var categoryColors = {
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
    self.getCategorySpending = function(filter) {
      return TransactionCategorizationService.getCategorizedTransactions(filter).then(function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        angular.forEach(transactions, function(txn) {
          var category = txn.category || 'Miscellaneous';
          if (!categoryMap[category]) {
            categoryMap[category] = { amount: 0, count: 0 };
          }
          categoryMap[category].amount += txn.amount || 0;
          categoryMap[category].count += 1;
          totalSpend += txn.amount || 0;
        });
        var categories = [];
        angular.forEach(categoryMap, function(value, key) {
          categories.push(new SpendingCategoryModel({
            categoryName: key,
            amount: value.amount,
            percentage: totalSpend > 0 ? ((value.amount / totalSpend) * 100).toFixed(2) : 0,
            transactionCount: value.count,
            color: categoryColors[key] || '#000000'
          }));
        });
        return categories;
      }).catch(function(error) {
        console.error('Error getting category spending:', error);
        return [];
      });
    };
    self.getMonthlyTrends = function(filter) {
      return TransactionCategorizationService.getCategorizedTransactions(filter).then(function(transactions) {
        var monthMap = {};
        angular.forEach(transactions, function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { totalSpend: 0, month: monthKey };
          }
          monthMap[monthKey].totalSpend += txn.amount || 0;
        });
        var trends = [];
        angular.forEach(monthMap, function(value) {
          trends.push(value);
        });
        return trends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      }).catch(function(error) {
        console.error('Error getting monthly trends:', error);
        return [];
      });
    };
  }
})();