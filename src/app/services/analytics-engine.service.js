(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
      var vm = this;
      vm.getAnalyticsData = function(dateRange) {
        return TransactionDataFactory.getCategorizedTransactions(dateRange).then(function(response) {
          var transactions = response.data;
          var categoryMap = {};
          var monthMap = {};
          var cardMap = {};
          transactions.forEach(function(txn) {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = {category: txn.category, amount: 0, transactionCount: 0};
            }
            categoryMap[txn.category].amount += txn.amount;
            categoryMap[txn.category].transactionCount += txn.transactionCount;
            if (!monthMap[txn.month]) {
              monthMap[txn.month] = {month: txn.month, totalSpend: 0, categoryBreakdown: []};
            }
            monthMap[txn.month].totalSpend += txn.amount;
            if (!cardMap[txn.cardId]) {
              cardMap[txn.cardId] = {cardId: txn.cardId, amount: 0};
            }
            cardMap[txn.cardId].amount += txn.amount;
          });
          var categorySpends = Object.values(categoryMap);
          var totalAmount = categorySpends.reduce(function(sum, cat) { return sum + cat.amount; }, 0);
          categorySpends.forEach(function(cat) {
            cat.percentage = totalAmount > 0 ? (cat.amount / totalAmount * 100).toFixed(2) : 0;
          });
          var monthlyTrends = Object.values(monthMap).sort(function(a, b) {
            return a.month > b.month ? -1 : 1;
          });
          var cardWiseSpends = Object.values(cardMap);
          return {
            categorySpends: categorySpends,
            monthlyTrends: monthlyTrends,
            cardWiseSpends: cardWiseSpends,
            dateRange: dateRange || {startDate: new Date(Date.now() - 365*24*60*60*1000), endDate: new Date()}
          };
        });
      };
    }]);
})();