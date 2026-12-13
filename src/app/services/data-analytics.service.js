(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAnalyticsService', [function() {
      this.aggregateSpendingData = function(categorizedTransactions) {
        var trendData = this._calculateMonthlyTrend(categorizedTransactions);
        var categoryData = this._calculateCategorySpend(categorizedTransactions);
        var cardData = this._calculateCardSpend(categorizedTransactions);
        return {
          trendData: trendData,
          categoryData: categoryData,
          cardData: cardData
        };
      };
      this._calculateMonthlyTrend = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(t) {
          var date = new Date(t.transactionDate);
          var key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[key]) {
            monthMap[key] = { month: key, totalSpend: 0, transactionCount: 0 };
          }
          monthMap[key].totalSpend += t.amount;
          monthMap[key].transactionCount++;
        });
        return Object.keys(monthMap).sort().map(function(k) {
          return monthMap[k];
        });
      };
      this._calculateCategorySpend = function(transactions) {
        var catMap = {};
        var total = 0;
        transactions.forEach(function(t) {
          if (!catMap[t.category]) {
            catMap[t.category] = 0;
          }
          catMap[t.category] += t.amount;
          total += t.amount;
        });
        return Object.keys(catMap).map(function(cat) {
          return {
            category: cat,
            totalSpend: catMap[cat],
            percentage: total > 0 ? (catMap[cat] / total * 100).toFixed(2) : 0
          };
        });
      };
      this._calculateCardSpend = function(transactions) {
        var cardMap = {};
        transactions.forEach(function(t) {
          if (!cardMap[t.cardId]) {
            cardMap[t.cardId] = {
              cardId: t.cardId,
              cardName: 'Card ' + t.cardId.slice(-4),
              totalSpend: 0,
              categoryBreakdown: {}
            };
          }
          cardMap[t.cardId].totalSpend += t.amount;
          if (!cardMap[t.cardId].categoryBreakdown[t.category]) {
            cardMap[t.cardId].categoryBreakdown[t.category] = 0;
          }
          cardMap[t.cardId].categoryBreakdown[t.category] += t.amount;
        });
        return Object.keys(cardMap).map(function(cid) {
          var card = cardMap[cid];
          card.categoryBreakdown = Object.keys(card.categoryBreakdown).map(function(cat) {
            return {
              category: cat,
              totalSpend: card.categoryBreakdown[cat],
              percentage: (card.categoryBreakdown[cat] / card.totalSpend * 100).toFixed(2)
            };
          });
          return card;
        });
      };
    }]);
})();