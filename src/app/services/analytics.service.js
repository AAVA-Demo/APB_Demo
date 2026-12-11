(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['TransactionService', '$q', function(TransactionService, $q) {
    var self = this;
    self.getSpendingSummary = function(userId, dateRange) {
      return TransactionService.fetchTransactions(userId, dateRange).then(function(transactions) {
        var summary = {
          totalSpend: 0,
          categoryBreakdown: [],
          monthlyTrend: [],
          cardWiseSpend: []
        };
        var categoryMap = {};
        var monthMap = {};
        var cardMap = {};
        transactions.forEach(function(txn) {
          summary.totalSpend += txn.amount;
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = 0;
          }
          categoryMap[txn.category] += txn.amount;
          var month = txn.transactionDate.substring(0, 7);
          if (!monthMap[month]) {
            monthMap[month] = 0;
          }
          monthMap[month] += txn.amount;
          if (!cardMap[txn.cardId]) {
            cardMap[txn.cardId] = {cardId: txn.cardId, cardLast4: txn.cardLast4 || '****', amount: 0};
          }
          cardMap[txn.cardId].amount += txn.amount;
        });
        for (var cat in categoryMap) {
          summary.categoryBreakdown.push({
            category: cat,
            amount: categoryMap[cat],
            percentage: (categoryMap[cat] / summary.totalSpend * 100).toFixed(2)
          });
        }
        for (var mon in monthMap) {
          summary.monthlyTrend.push({month: mon, amount: monthMap[mon]});
        }
        summary.monthlyTrend.sort(function(a, b) { return a.month.localeCompare(b.month); });
        for (var cid in cardMap) {
          summary.cardWiseSpend.push(cardMap[cid]);
        }
        return summary;
      });
    };
  }]);
})();