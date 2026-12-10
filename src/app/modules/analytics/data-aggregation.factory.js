(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('DataAggregationFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          var categoryMap = {};
          var total = 0;
          transactions.forEach(function(t) {
            if (!categoryMap[t.category]) {
              categoryMap[t.category] = 0;
            }
            categoryMap[t.category] += t.amount;
            total += t.amount;
          });
          var result = [];
          for (var cat in categoryMap) {
            result.push({
              category: cat,
              amount: categoryMap[cat],
              percentage: total > 0 ? (categoryMap[cat] / total * 100).toFixed(2) : 0
            });
          }
          return result;
        },
        aggregateByMonth: function(transactions) {
          var monthMap = {};
          transactions.forEach(function(t) {
            var date = new Date(t.date);
            var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = 0;
            }
            monthMap[monthKey] += t.amount;
          });
          var result = [];
          for (var month in monthMap) {
            result.push({
              month: month,
              totalSpend: monthMap[month]
            });
          }
          result.sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
          return result;
        },
        aggregateByCard: function(transactions) {
          var cardMap = {};
          transactions.forEach(function(t) {
            if (!cardMap[t.cardId]) {
              cardMap[t.cardId] = {
                cardId: t.cardId,
                cardName: t.cardName,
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
          var result = [];
          for (var cardId in cardMap) {
            result.push(cardMap[cardId]);
          }
          return result;
        }
      };
    }]);
})();