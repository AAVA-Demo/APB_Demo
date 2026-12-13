(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('AnalyticsService', ['TransactionAPIService', 'CategorizationService', '$q', function(TransactionAPIService, CategorizationService, $q) {
      this.loadSpendingData = function() {
        const dateRange = { from: new Date(new Date().setMonth(new Date().getMonth() - 12)), to: new Date() };
        return TransactionAPIService.fetchTransactions(dateRange)
          .then(function(transactions) {
            const categorized = CategorizationService.categorizeTransactions(transactions);
            const monthlyTrends = aggregateByMonth(categorized);
            const categoryBreakdown = aggregateByCategory(categorized);
            return { monthlyTrends: monthlyTrends, categoryBreakdown: categoryBreakdown };
          });
      };
      function aggregateByMonth(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const monthKey = txn.transactionDate.toISOString().substring(0, 7);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = 0;
          }
          monthMap[monthKey] += txn.amount;
        });
        const monthlyArray = [];
        for (const key in monthMap) {
          const date = new Date(key + '-01');
          monthlyArray.push({ month: date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }), totalSpend: monthMap[key] });
        }
        return monthlyArray.sort(function(a, b) { return new Date(a.month) - new Date(b.month); });
      }
      function aggregateByCategory(transactions) {
        const catMap = {};
        let total = 0;
        transactions.forEach(function(txn) {
          if (!catMap[txn.category]) {
            catMap[txn.category] = 0;
          }
          catMap[txn.category] += txn.amount;
          total += txn.amount;
        });
        const catArray = [];
        for (const cat in catMap) {
          catArray.push({ category: cat, amount: catMap[cat], percentage: ((catMap[cat] / total) * 100).toFixed(2) });
        }
        return catArray.sort(function(a, b) { return b.amount - a.amount; });
      }
    }]);