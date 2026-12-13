(function() {
  'use strict';
  angular.module('analytics')
    .service('analyticsService', ['transactionDataService', 'categorizationService', '$q', function(transactionDataService, categorizationService, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        return transactionDataService.fetchTransactions(dateRange)
          .then(function(transactions) {
            var categorized = categorizationService.categorizeTransactions(transactions);
            return aggregateData(categorized);
          });
      };

      function aggregateData(transactions) {
        var categorySpends = {};
        var monthlyTrends = {};
        var cardWiseSpends = {};
        var totalSpend = 0;

        transactions.forEach(function(txn) {
          totalSpend += txn.amount;

          if (!categorySpends[txn.category]) {
            categorySpends[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 };
          }
          categorySpends[txn.category].totalAmount += txn.amount;
          categorySpends[txn.category].transactionCount++;

          var monthKey = txn.transactionDate.toISOString().substring(0, 7);
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthlyTrends[monthKey].totalSpend += txn.amount;
          if (!monthlyTrends[monthKey].categoryBreakdown[txn.category]) {
            monthlyTrends[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthlyTrends[monthKey].categoryBreakdown[txn.category] += txn.amount;

          if (!cardWiseSpends[txn.cardId]) {
            cardWiseSpends[txn.cardId] = 0;
          }
          cardWiseSpends[txn.cardId] += txn.amount;
        });

        Object.keys(categorySpends).forEach(function(cat) {
          categorySpends[cat].percentage = (categorySpends[cat].totalAmount / totalSpend) * 100;
        });

        return {
          categorySpends: Object.values(categorySpends),
          monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          }),
          cardWiseSpends: cardWiseSpends
        };
      }
    }]);
})();