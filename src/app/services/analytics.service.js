(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['TransactionFactory', '$q', function(TransactionFactory, $q) {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getSpendingAnalytics = function() {
      return TransactionFactory.getHistory({months: 12}).$promise.then(transactions => {
        const categoryBreakdown = categories.map(cat => {
          const catTransactions = transactions.filter(t => t.category === cat);
          const totalAmount = catTransactions.reduce((sum, t) => sum + t.amount, 0);
          return {category: cat, totalAmount, transactionCount: catTransactions.length, percentage: 0};
        });
        const total = categoryBreakdown.reduce((sum, c) => sum + c.totalAmount, 0);
        categoryBreakdown.forEach(c => c.percentage = total > 0 ? (c.totalAmount / total * 100).toFixed(2) : 0);
        const monthlyMap = {};
        transactions.forEach(t => {
          const monthKey = new Date(t.transactionDate).toISOString().substring(0, 7);
          if (!monthlyMap[monthKey]) monthlyMap[monthKey] = {month: monthKey, year: parseInt(monthKey.substring(0, 4)), totalSpend: 0};
          monthlyMap[monthKey].totalSpend += t.amount;
        });
        const monthlyTrends = Object.values(monthlyMap);
        return {categoryBreakdown, monthlyTrends, transactionHistory: transactions};
      }).catch(() => ({
        categoryBreakdown: categories.map(cat => ({category: cat, totalAmount: 0, transactionCount: 0, percentage: 0})),
        monthlyTrends: [],
        transactionHistory: []
      }));
    };
  }]);
})();