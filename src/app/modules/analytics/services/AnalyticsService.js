(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['$http', '$q', 'CategorizationFactory', 'API_CONFIG', function($http, $q, CategorizationFactory, API_CONFIG) {
    this.getSpendingData = function(dateRange) {
      var params = {};
      if (dateRange && dateRange.startDate) params.startDate = dateRange.startDate;
      if (dateRange && dateRange.endDate) params.endDate = dateRange.endDate;
      return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TRANSACTIONS, { params: params, timeout: API_CONFIG.TIMEOUT }).then(function(response) {
        var transactions = response.data.transactions || [];
        var categorized = CategorizationFactory.categorize(transactions);
        var categoryTotals = {};
        var totalSpend = 0;
        categorized.forEach(function(txn) {
          if (!categoryTotals[txn.category]) {
            categoryTotals[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryTotals[txn.category].totalAmount += txn.amount;
          categoryTotals[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categorySpending = Object.keys(categoryTotals).map(function(cat) {
          var data = categoryTotals[cat];
          data.percentage = totalSpend > 0 ? ((data.totalAmount / totalSpend) * 100).toFixed(2) : 0;
          return data;
        });
        var monthlyTrends = {};
        categorized.forEach(function(txn) {
          var month = new Date(txn.transactionDate).toISOString().substring(0, 7);
          if (!monthlyTrends[month]) monthlyTrends[month] = { month: month, totalSpend: 0, categoryBreakdown: {} };
          monthlyTrends[month].totalSpend += txn.amount;
          if (!monthlyTrends[month].categoryBreakdown[txn.category]) {
            monthlyTrends[month].categoryBreakdown[txn.category] = 0;
          }
          monthlyTrends[month].categoryBreakdown[txn.category] += txn.amount;
        });
        return {
          categorySpending: categorySpending,
          monthlyTrends: Object.values(monthlyTrends),
          transactions: categorized
        };
      }).catch(function() {
        return { categorySpending: [], monthlyTrends: [], transactions: [] };
      });
    };
  }]);
})();