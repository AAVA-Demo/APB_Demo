(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['TransactionDataFactory', '$q', '$filter', function(TransactionDataFactory, $q, $filter) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getSpendingAnalytics = function(dateRange) {
        return TransactionDataFactory.getTransactions(dateRange).then(function(response) {
          const transactions = response.data;
          const totalSpend = transactions.reduce((sum, txn) => sum + txn.amount, 0);
          const categoryMap = {};
          categories.forEach(cat => { categoryMap[cat] = 0; });
          transactions.forEach(txn => {
            if (categoryMap.hasOwnProperty(txn.category)) {
              categoryMap[txn.category] += txn.amount;
            }
          });
          const categoryData = categories.map(cat => ({
            name: cat,
            amount: categoryMap[cat],
            percentage: totalSpend > 0 ? ((categoryMap[cat] / totalSpend) * 100).toFixed(2) : 0
          }));
          const monthMap = {};
          transactions.forEach(txn => {
            const monthKey = $filter('date')(txn.date, 'MMM yyyy');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = 0;
            }
            monthMap[monthKey] += txn.amount;
          });
          const monthlyTrends = Object.keys(monthMap).map(month => ({
            month: month,
            totalSpend: monthMap[month]
          }));
          return {
            categories: categoryData,
            monthlyTrends: monthlyTrends,
            totalSpend: totalSpend,
            transactionCount: transactions.length
          };
        });
      };
    }]);
})();