(function() {
  'use strict';
  angular.module('analytics')
    .service('AnalyticsService', ['TransactionApiFactory', '$q', function(TransactionApiFactory, $q) {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getSpendingInsights = function() {
        const deferred = $q.defer();
        TransactionApiFactory.fetchTransactions().then(function(transactions) {
          const analyticsData = {
            categorySpending: calculateCategorySpending(transactions),
            monthlyTrends: calculateMonthlyTrends(transactions),
            totalTransactions: transactions.length,
            dateRange: getDateRange(transactions)
          };
          deferred.resolve(analyticsData);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      function calculateCategorySpending(transactions) {
        const categoryMap = {};
        const totalAmount = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
        });
        transactions.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
          }
        });
        const result = [];
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat].percentage = totalAmount > 0 ? (categoryMap[cat].totalAmount / totalAmount * 100).toFixed(2) : 0;
          result.push(categoryMap[cat]);
        });
        return result;
      }
      function calculateMonthlyTrends(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.transactionDate);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
        });
        const result = Object.keys(monthMap).sort().map(function(key) {
          return monthMap[key];
        });
        return result;
      }
      function getDateRange(transactions) {
        if (transactions.length === 0) {
          return { start: new Date(), end: new Date() };
        }
        const dates = transactions.map(function(txn) { return new Date(txn.transactionDate); });
        return {
          start: new Date(Math.min.apply(null, dates)),
          end: new Date(Math.max.apply(null, dates))
        };
      }
    }]);
})();