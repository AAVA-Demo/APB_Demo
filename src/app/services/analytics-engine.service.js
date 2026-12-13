(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsEngineService', [function() {
    var self = this;
    self.calculateInsights = function(transactions) {
      var monthlyTrends = {}, cardWiseSpend = {}, categoryWiseSpend = {};
      var totalSpend = 0;
      angular.forEach(transactions, function(txn) {
        var month = new Date(txn.transactionDate).toISOString().substring(0, 7);
        if (!monthlyTrends[month]) { monthlyTrends[month] = { month: month, totalSpend: 0, transactionCount: 0 }; }
        monthlyTrends[month].totalSpend += txn.amount;
        monthlyTrends[month].transactionCount++;
        if (!cardWiseSpend[txn.cardId]) { cardWiseSpend[txn.cardId] = { cardId: txn.cardId, cardNumber: txn.cardNumber, totalSpend: 0 }; }
        cardWiseSpend[txn.cardId].totalSpend += txn.amount;
        if (!categoryWiseSpend[txn.category]) { categoryWiseSpend[txn.category] = { categoryId: txn.category, categoryName: txn.category, totalSpend: 0, transactionCount: 0 }; }
        categoryWiseSpend[txn.category].totalSpend += txn.amount;
        categoryWiseSpend[txn.category].transactionCount++;
        totalSpend += txn.amount;
      });
      var monthlyTrendsArray = Object.values(monthlyTrends).sort(function(a, b) { return a.month.localeCompare(b.month); });
      var cardWiseSpendArray = Object.values(cardWiseSpend).map(function(c) { c.percentage = totalSpend > 0 ? (c.totalSpend / totalSpend * 100).toFixed(2) : 0; return c; });
      var categoryWiseSpendArray = Object.values(categoryWiseSpend).map(function(c) { c.percentage = totalSpend > 0 ? (c.totalSpend / totalSpend * 100).toFixed(2) : 0; return c; });
      return {
        userId: 'user123',
        period: new Date().toISOString().substring(0, 7),
        monthlyTrends: monthlyTrendsArray,
        cardWiseSpend: cardWiseSpendArray,
        categoryWiseSpend: categoryWiseSpendArray
      };
    };
  }]);
})();