(function() {
  'use strict';
  angular.module('creditCard.services')
    .service('AnalyticsService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        return TransactionDataFactory.fetchTransactions(dateRange).then(transactions => {
          const categorySpending = {
            'Food & Dining': 0,
            'Fuel': 0,
            'Shopping': 0,
            'Travel': 0,
            'Entertainment': 0,
            'Utilities': 0,
            'Healthcare': 0,
            'Education': 0,
            'Miscellaneous': 0
          };
          transactions.forEach(t => {
            if (categorySpending.hasOwnProperty(t.category)) {
              categorySpending[t.category] += t.amount;
            }
          });
          const monthlyMap = {};
          transactions.forEach(t => {
            const monthKey = new Date(t.transactionDate).toISOString().substring(0, 7);
            if (!monthlyMap[monthKey]) {
              monthlyMap[monthKey] = 0;
            }
            monthlyMap[monthKey] += t.amount;
          });
          const monthlyTrends = Object.keys(monthlyMap).sort().map(month => ({
            month: month,
            totalSpend: monthlyMap[month]
          }));
          return {
            categorySpending: categorySpending,
            monthlyTrends: monthlyTrends,
            dateRange: dateRange || { start: null, end: null }
          };
        });
      };
    }]);
})();