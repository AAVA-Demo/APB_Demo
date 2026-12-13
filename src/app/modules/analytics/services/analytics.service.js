(function() {
  'use strict';
  angular.module('app.analytics')
    .service('AnalyticsService', ['$http', '$q', 'TransactionDataService', function($http, $q, TransactionDataService) {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      
      this.getSpendingAnalytics = function(dateRange) {
        return TransactionDataService.getMockTransactions(12)
          .then(function(transactions) {
            const filtered = filterTransactionsByDateRange(transactions, dateRange);
            const categorySpending = aggregateByCategory(filtered);
            const monthlyTrends = calculateMonthlyTrends(filtered);
            const totalSpending = filtered.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
            return {
              selectedDateRange: dateRange,
              categorySpending: categorySpending,
              monthlyTrends: monthlyTrends,
              totalSpending: totalSpending
            };
          });
      };
      
      function filterTransactionsByDateRange(transactions, dateRange) {
        if (!dateRange || !dateRange.startDate || !dateRange.endDate) {
          return transactions;
        }
        return transactions.filter(function(txn) {
          const txnDate = new Date(txn.date);
          return txnDate >= dateRange.startDate && txnDate <= dateRange.endDate;
        });
      }
      
      function aggregateByCategory(transactions) {
        const categoryMap = {};
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = { category: cat, amount: 0, transactionCount: 0 };
        });
        transactions.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].amount += txn.amount;
            categoryMap[txn.category].transactionCount++;
          }
        });
        const total = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        const result = [];
        CATEGORIES.forEach(function(cat) {
          const data = categoryMap[cat];
          data.percentage = total > 0 ? (data.amount / total) * 100 : 0;
          result.push(data);
        });
        return result;
      }
      
      function calculateMonthlyTrends(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.date);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalAmount: 0, categoryBreakdown: {} };
          }
          monthMap[monthKey].totalAmount += txn.amount;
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
      
      this.getCategories = function() {
        return CATEGORIES;
      };
    }]);
})();