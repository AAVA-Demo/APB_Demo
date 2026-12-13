(function() {
  'use strict';
  angular.module('transactionManagement')
    .service('CardAggregationService', [function() {
      var self = this;
      self.aggregateByCard = function(transactions) {
        var cardMap = {};
        var total = 0;
        transactions.forEach(function(t) {
          if (!cardMap[t.cardId]) {
            cardMap[t.cardId] = {
              cardId: t.cardId,
              cardName: t.cardName,
              totalSpend: 0,
              transactionCount: 0,
              percentage: 0
            };
          }
          cardMap[t.cardId].totalSpend += t.amount;
          cardMap[t.cardId].transactionCount++;
          total += t.amount;
        });
        var result = [];
        for (var cardId in cardMap) {
          var item = cardMap[cardId];
          item.percentage = total > 0 ? (item.totalSpend / total * 100) : 0;
          result.push(item);
        }
        return result;
      };
    }]);
})();