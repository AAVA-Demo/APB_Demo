(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsEngineService', [function() {
    var self = this;
    this.aggregateData = function(transactions) {
      var categorySpends = {};
      var monthlyTrends = {};
      var cardSpends = {};
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      categories.forEach(function(cat) {
        categorySpends[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
      });
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        var amount = txn.amount || 0;
        totalSpend += amount;
        var category = txn.category || 'Miscellaneous';
        if (!categorySpends[category]) {
          categorySpends[category] = { category: category, totalAmount: 0, transactionCount: 0, percentage: 0 };
        }
        categorySpends[category].totalAmount += amount;
        categorySpends[category].transactionCount++;
        var monthKey = new Date(txn.transactionDate).toISOString().substring(0, 7);
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, transactionCount: 0, categories: {} };
        }
        monthlyTrends[monthKey].totalSpend += amount;
        monthlyTrends[monthKey].transactionCount++;
        if (!monthlyTrends[monthKey].categories[category]) {
          monthlyTrends[monthKey].categories[category] = { category: category, totalAmount: 0, transactionCount: 0 };
        }
        monthlyTrends[monthKey].categories[category].totalAmount += amount;
        monthlyTrends[monthKey].categories[category].transactionCount++;
        var cardId = txn.cardId;
        if (!cardSpends[cardId]) {
          cardSpends[cardId] = {
            cardId: cardId,
            cardName: txn.cardName || 'Unknown',
            cardNumber: txn.cardNumber || '',
            totalSpend: 0,
            categoryBreakdown: {}
          };
        }
        cardSpends[cardId].totalSpend += amount;
        if (!cardSpends[cardId].categoryBreakdown[category]) {
          cardSpends[cardId].categoryBreakdown[category] = { category: category, totalAmount: 0, transactionCount: 0 };
        }
        cardSpends[cardId].categoryBreakdown[category].totalAmount += amount;
        cardSpends[cardId].categoryBreakdown[category].transactionCount++;
      });
      Object.keys(categorySpends).forEach(function(cat) {
        categorySpends[cat].percentage = totalSpend > 0 ? (categorySpends[cat].totalAmount / totalSpend) * 100 : 0;
      });
      var categoryArray = Object.keys(categorySpends).map(function(key) { return categorySpends[key]; });
      var monthlyArray = Object.keys(monthlyTrends).map(function(key) {
        var trend = monthlyTrends[key];
        trend.categories = Object.keys(trend.categories).map(function(cat) { return trend.categories[cat]; });
        return trend;
      }).sort(function(a, b) { return a.month.localeCompare(b.month); });
      var cardArray = Object.keys(cardSpends).map(function(key) {
        var card = cardSpends[key];
        card.categoryBreakdown = Object.keys(card.categoryBreakdown).map(function(cat) { return card.categoryBreakdown[cat]; });
        return card;
      });
      return {
        categorySpends: categoryArray,
        monthlyTrends: monthlyArray,
        cardSpends: cardArray,
        dateRange: { startDate: null, endDate: null }
      };
    };
  }]);
})();