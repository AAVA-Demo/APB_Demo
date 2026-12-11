(function() {
  'use strict';
  angular.module('creditCardApp').factory('analyticsFactory', ['categoryService', 'trendAnalysisService', '$q', function(categoryService, trendAnalysisService, $q) {
    return {
      processTransactions: function(transactions) {
        return $q.all([
          categoryService.classifyTransactions(transactions),
          trendAnalysisService.calculateTrends(transactions)
        ]).then(([categoryData, trendData]) => {
          const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
          const categoryTotals = categories.map(cat => {
            const total = categoryData.filter(c => c.category === cat).reduce((sum, c) => sum + c.totalAmount, 0);
            return total;
          });
          const months = trendData.map(t => t.month);
          const monthlyTotals = trendData.map(t => t.totalSpend);
          return {
            categoryData: {
              labels: categories,
              datasets: [{
                label: 'Category-wise Spending',
                data: categoryTotals,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            trendData: {
              labels: months,
              datasets: [{
                label: 'Monthly Spend Trend',
                data: monthlyTotals,
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
              }]
            }
          };
        });
      }
    };
  }]);
})();