(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', [function() {
    var self = this;
    self.analyzeCardSpending = function(cardId, transactions) {
      var monthlyTrend = {};
      var categoryBreakdown = {};
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        var month = new Date(txn.date).toISOString().substring(0, 7);
        monthlyTrend[month] = (monthlyTrend[month] || 0) + txn.amount;
        categoryBreakdown[txn.category] = (categoryBreakdown[txn.category] || 0) + txn.amount;
        totalSpend += txn.amount;
      });
      var monthlyArray = Object.keys(monthlyTrend).map(function(month) {
        return { month: month, amount: monthlyTrend[month] };
      });
      var categoryArray = Object.keys(categoryBreakdown).map(function(cat) {
        return { category: cat, amount: categoryBreakdown[cat] };
      });
      return {
        cardId: cardId,
        monthlyTrend: monthlyArray,
        categoryBreakdown: categoryArray,
        utilizationRate: 0,
        comparisonScore: 0
      };
    };
    self.compareCards = function(cardAnalyses) {
      if (!cardAnalyses || cardAnalyses.length === 0) {
        return {
          cards: [],
          mostUsedCard: null,
          leastUsedCard: null,
          recommendations: []
        };
      }
      var cards = cardAnalyses.map(function(analysis) {
        var monthlySpend = analysis.monthlyTrend.reduce(function(sum, m) { return sum + m.amount; }, 0);
        return {
          cardId: analysis.cardId,
          monthlySpend: monthlySpend,
          utilizationRate: analysis.utilizationRate
        };
      });
      cards.sort(function(a, b) { return b.monthlySpend - a.monthlySpend; });
      return {
        cards: cards,
        mostUsedCard: cards[0].cardId,
        leastUsedCard: cards[cards.length - 1].cardId,
        recommendations: ['Consider using ' + cards[cards.length - 1].cardId + ' more for better rewards']
      };
    };
  }]);
})();