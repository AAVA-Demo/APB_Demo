(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineFactory', ['CategoryService', '$filter', '$q', function(CategoryService, $filter, $q) {
      var factory = {};
      factory.processAnalytics = function(transactions, categories) {
        if (!transactions || transactions.length === 0) {
          return {
            userId: 'user123',
            dateRange: {startDate: null, endDate: null},
            categoryBreakdown: [],
            monthlyTrends: [],
            totalTransactions: 0,
            totalSpend: 0
          };
        }
        var categoryMap = {};
        categories.forEach(function(cat) {
          categoryMap[cat.categoryName] = {category: cat.categoryName, amount: 0, percentage: 0, color: cat.color};
        });
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].amount += txn.amount;
          }
          totalSpend += txn.amount;
        });
        var categoryBreakdown = Object.values(categoryMap).filter(function(cat) { return cat.amount > 0; });
        categoryBreakdown.forEach(function(cat) {
          cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend * 100) : 0;
        });
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var monthKey = $filter('date')(txn.transactionDate, 'yyyy-MM');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = 0;
          }
          monthlyMap[monthKey] += txn.amount;
        });
        var monthlyTrends = Object.keys(monthlyMap).sort().map(function(month) {
          return {month: month, totalSpend: monthlyMap[month]};
        });
        return {
          userId: 'user123',
          dateRange: {startDate: transactions[0].transactionDate, endDate: transactions[transactions.length - 1].transactionDate},
          categoryBreakdown: categoryBreakdown,
          monthlyTrends: monthlyTrends,
          totalTransactions: transactions.length,
          totalSpend: totalSpend
        };
      };
      factory.reprocessAnalytics = function(transactions, categories, filterParams) {
        var filteredTransactions = transactions;
        if (filterParams && filterParams.category) {
          filteredTransactions = transactions.filter(function(txn) {
            return txn.category === filterParams.category;
          });
        }
        if (filterParams && filterParams.startDate && filterParams.endDate) {
          filteredTransactions = filteredTransactions.filter(function(txn) {
            return txn.transactionDate >= filterParams.startDate && txn.transactionDate <= filterParams.endDate;
          });
        }
        return factory.processAnalytics(filteredTransactions, categories);
      };
      return factory;
    }]);
})();