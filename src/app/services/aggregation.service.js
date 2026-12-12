(function() {
  'use strict';
  angular.module('creditCardApp').service('AggregationService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
    this.calculateTrends = function(transactions) {
      const monthlyMap = {};
      transactions.forEach(t => {
        const monthKey = new Date(t.date).toISOString().substring(0, 7);
        if (!monthlyMap[monthKey]) monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
        monthlyMap[monthKey].totalSpend += t.amount;
        if (!monthlyMap[monthKey].categoryBreakdown[t.category]) {
          monthlyMap[monthKey].categoryBreakdown[t.category] = {category: t.category, totalAmount: 0, transactionCount: 0};
        }
        monthlyMap[monthKey].categoryBreakdown[t.category].totalAmount += t.amount;
        monthlyMap[monthKey].categoryBreakdown[t.category].transactionCount++;
      });
      return Object.values(monthlyMap).map(m => ({
        month: m.month,
        totalSpend: m.totalSpend,
        categoryBreakdown: Object.values(m.categoryBreakdown)
      }));
    };
  }]);
})();