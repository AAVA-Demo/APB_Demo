(function() {
  'use strict';
  angular.module('creditCard.analytics').service('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['TransactionApiService', '$q'];
  function AnalyticsService(TransactionApiService, $q) {
    this.getCategorySpending = function(filter) {
      return TransactionApiService.fetchTransactions(filter).then(function(transactions) {
        let filtered = transactions;
        if (filter.categories && filter.categories.length > 0) {
          filtered = filtered.filter(function(t) {
            return filter.categories.indexOf(t.category) > -1;
          });
        }
        if (filter.startDate) {
          filtered = filtered.filter(function(t) {
            return new Date(t.date) >= new Date(filter.startDate);
          });
        }
        if (filter.endDate) {
          filtered = filtered.filter(function(t) {
            return new Date(t.date) <= new Date(filter.endDate);
          });
        }
        const categoryMap = {};
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        categories.forEach(function(cat) {
          categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
        });
        let totalSpend = 0;
        filtered.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
            totalSpend += txn.amount;
          }
        });
        const categorySpending = [];
        Object.keys(categoryMap).forEach(function(cat) {
          const data = categoryMap[cat];
          data.percentage = totalSpend > 0 ? (data.totalAmount / totalSpend) * 100 : 0;
          categorySpending.push(data);
        });
        return {
          categorySpending: categorySpending,
          transactions: filtered
        };
      });
    };
  }
})();