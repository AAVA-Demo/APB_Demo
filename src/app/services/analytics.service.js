angular.module('creditCardApp').service('AnalyticsService', ['TransactionService', 'CategoryFactory', '$q', function(TransactionService, CategoryFactory, $q) {
  this.getSpendingAnalytics = function(startDate, endDate, category, cardId) {
    return TransactionService.fetchTransactions(startDate, endDate, cardId).then(function(transactions) {
      var categorized = CategoryFactory.classifyTransactions(transactions);
      if (category && category !== 'All') {
        categorized = categorized.filter(function(txn) { return txn.category === category; });
      }
      var categorySpend = {};
      var monthlyTrends = {};
      categorized.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categorySpend[cat]) {
          categorySpend[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
        }
        categorySpend[cat].totalAmount += txn.amount;
        categorySpend[cat].transactionCount++;
        var month = txn.date.substring(0, 7);
        if (!monthlyTrends[month]) {
          monthlyTrends[month] = { month: month, totalSpend: 0, categoryBreakdown: {} };
        }
        monthlyTrends[month].totalSpend += txn.amount;
        if (!monthlyTrends[month].categoryBreakdown[cat]) {
          monthlyTrends[month].categoryBreakdown[cat] = 0;
        }
        monthlyTrends[month].categoryBreakdown[cat] += txn.amount;
      });
      var totalSpend = Object.values(categorySpend).reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
      Object.values(categorySpend).forEach(function(cat) {
        cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
      });
      return {
        categorySpend: Object.values(categorySpend),
        monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) { return a.month.localeCompare(b.month); }),
        totalSpend: totalSpend
      };
    });
  };

  this.getCardWiseAnalysis = function(cardId, months) {
    return TransactionService.getCardTransactions(cardId, months).then(function(transactions) {
      var categorized = CategoryFactory.classifyTransactions(transactions);
      var categorySpend = {};
      var totalSpend = 0;
      categorized.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categorySpend[cat]) {
          categorySpend[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
        }
        categorySpend[cat].totalAmount += txn.amount;
        categorySpend[cat].transactionCount++;
        totalSpend += txn.amount;
      });
      Object.values(categorySpend).forEach(function(cat) {
        cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
      });
      return {
        categorySpend: Object.values(categorySpend),
        totalSpend: totalSpend,
        transactionCount: categorized.length
      };
    });
  };
}]);