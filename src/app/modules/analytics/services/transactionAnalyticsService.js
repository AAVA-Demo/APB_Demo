(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionAnalyticsService', ['apiService', '$q', 'categoryEngineFactory', function(apiService, $q, categoryEngineFactory) {
    this.fetchTransactionAnalytics = function(userId, dateRange) {
      const endpoint = '/api/transactions?userId=' + (userId || 'default');
      return apiService.get(endpoint).then(response => {
        const transactions = categoryEngineFactory.categorizeTransactions(response.data);
        const categorySpend = this.calculateCategorySpend(transactions);
        return {transactions: transactions, categorySpend: categorySpend};
      }).catch(error => {
        console.error('Error fetching transaction analytics:', error);
        return $q.reject(error);
      });
    };
    this.fetchMonthlyTrends = function(userId) {
      return apiService.get('/api/analytics/monthly-trends?userId=' + (userId || 'default')).then(response => {
        return response.data;
      }).catch(error => {
        console.error('Error fetching monthly trends:', error);
        return $q.reject(error);
      });
    };
    this.calculateCategorySpend = function(transactions) {
      const categoryMap = {};
      let total = 0;
      transactions.forEach(t => {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = {categoryName: t.category, totalAmount: 0, transactionCount: 0, color: t.categoryColor};
        }
        categoryMap[t.category].totalAmount += t.amount;
        categoryMap[t.category].transactionCount++;
        total += t.amount;
      });
      const categorySpend = Object.values(categoryMap).map(cat => {
        cat.percentage = total > 0 ? ((cat.totalAmount / total) * 100).toFixed(2) : 0;
        return cat;
      });
      return categorySpend;
    };
  }]);
})();