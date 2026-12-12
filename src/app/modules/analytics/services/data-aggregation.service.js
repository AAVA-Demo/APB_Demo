(function() {
  'use strict';
  angular.module('app.analytics').service('DataAggregationService', ['$filter', function($filter) {
    var self = this;
    self.aggregateData = function(transactions) {
      var totalSpend = 0;
      var categoryBreakdown = {};
      var monthlyTrends = {};
      var cardWiseSpend = {};
      transactions.forEach(function(txn) {
        totalSpend += txn.amount;
        if (!categoryBreakdown[txn.category]) {
          categoryBreakdown[txn.category] = {categoryName: txn.category, amount: 0, transactionCount: 0};
        }
        categoryBreakdown[txn.category].amount += txn.amount;
        categoryBreakdown[txn.category].transactionCount++;
        var monthKey = $filter('date')(txn.transactionDate, 'MMM yyyy');
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = {month: monthKey, amount: 0};
        }
        monthlyTrends[monthKey].amount += txn.amount;
        if (!cardWiseSpend[txn.cardId]) {
          cardWiseSpend[txn.cardId] = {cardId: txn.cardId, cardName: txn.cardId, totalSpend: 0};
        }
        cardWiseSpend[txn.cardId].totalSpend += txn.amount;
      });
      for (var cat in categoryBreakdown) {
        categoryBreakdown[cat].percentage = (categoryBreakdown[cat].amount / totalSpend * 100).toFixed(2);
      }
      return {
        totalSpend: totalSpend,
        monthlyTrends: Object.values(monthlyTrends),
        categoryBreakdown: categoryBreakdown,
        cardWiseSpend: Object.values(cardWiseSpend)
      };
    };
  }]);
})();