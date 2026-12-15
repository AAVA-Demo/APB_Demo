(function() {
  'use strict';
  angular.module('creditCard.trends')
    .factory('TimeSeriesProcessor', [function() {
      return {
        processMonthlyData: function(rawData) {
          if (!rawData || !rawData.cards) return { cards: [], aggregatedTrend: [] };
          var monthlyMap = {};
          rawData.cards.forEach(function(card) {
            if (!card.monthlySpend) return;
            card.monthlySpend.forEach(function(ms) {
              if (!monthlyMap[ms.month]) {
                monthlyMap[ms.month] = { month: ms.month, year: ms.year, amount: 0, transactionCount: 0 };
              }
              monthlyMap[ms.month].amount += ms.amount;
              monthlyMap[ms.month].transactionCount += ms.transactionCount;
            });
          });
          var aggregatedTrend = Object.keys(monthlyMap).map(function(key) {
            return monthlyMap[key];
          }).sort(function(a, b) {
            return new Date(a.month) - new Date(b.month);
          });
          return {
            cards: rawData.cards,
            aggregatedTrend: aggregatedTrend
          };
        },
        filterData: function(data, cardId) {
          if (!data || !cardId) return data;
          var filteredCard = data.cards.find(function(c) { return c.cardId === cardId; });
          if (!filteredCard) return data;
          return {
            cards: [filteredCard],
            aggregatedTrend: filteredCard.monthlySpend || []
          };
        }
      };
    }]);
})();