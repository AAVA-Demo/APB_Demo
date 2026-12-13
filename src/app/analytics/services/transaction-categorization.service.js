(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('TransactionCategorizationService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getCategorySpend = function() {
      return TransactionDataFactory.fetchTransactions().then(function(response) {
        const transactions = response.data;
        const categoryMap = {};
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0, percentage: 0};
        });
        transactions.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].totalSpend += txn.amount;
            categoryMap[txn.category].transactionCount += 1;
          }
        });
        const totalSpend = Object.values(categoryMap).reduce(function(sum, cat) { return sum + cat.totalSpend; }, 0);
        Object.values(categoryMap).forEach(function(cat) {
          if (totalSpend > 0) {
            cat.percentage = ((cat.totalSpend / totalSpend) * 100).toFixed(2);
          }
        });
        return Object.values(categoryMap);
      });
    };
    this.getMonthlyTrends = function() {
      return TransactionDataFactory.fetchTransactions().then(function(response) {
        const transactions = response.data;
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.transactionDate);
          const monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, year: date.getFullYear(), totalSpend: 0};
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return Object.values(monthMap).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      });
    };
  }]);
})();