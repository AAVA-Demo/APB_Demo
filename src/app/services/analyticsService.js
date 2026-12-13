(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsService', ['$q', 'TransactionDataService', function($q, TransactionDataService) {
      const service = this;
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      let cachedTransactions = [];

      service.getCategorySpending = function(dateRange) {
        return TransactionDataService.fetchTransactions(dateRange)
          .then(function(transactions) {
            cachedTransactions = transactions;
            const categoryMap = {};
            CATEGORIES.forEach(cat => categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0 });

            transactions.forEach(txn => {
              if (categoryMap[txn.category]) {
                categoryMap[txn.category].totalAmount += txn.amount;
                categoryMap[txn.category].transactionCount++;
              }
            });

            const totalSpend = Object.values(categoryMap).reduce((sum, cat) => sum + cat.totalAmount, 0);
            const categoryData = Object.values(categoryMap).map(cat => {
              cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
              return cat;
            });

            const monthlyTrends = calculateMonthlyTrends(transactions);

            return {
              categoryData: categoryData,
              monthlyTrends: monthlyTrends
            };
          });
      };

      service.getTransactionsByCategory = function(category, dateRange) {
        return $q.resolve(cachedTransactions.filter(txn => txn.category === category));
      };

      function calculateMonthlyTrends(transactions) {
        const monthMap = {};
        transactions.forEach(txn => {
          const month = new Date(txn.date).toISOString().substring(0, 7);
          if (!monthMap[month]) {
            monthMap[month] = { month: month, categoryBreakdown: {}, totalSpend: 0 };
            CATEGORIES.forEach(cat => monthMap[month].categoryBreakdown[cat] = 0);
          }
          if (monthMap[month].categoryBreakdown[txn.category] !== undefined) {
            monthMap[month].categoryBreakdown[txn.category] += txn.amount;
          }
          monthMap[month].totalSpend += txn.amount;
        });
        return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
      }
    }]);
})();