(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalyticsService', ['TransactionHistoryFactory', '$q', function(TransactionHistoryFactory, $q) {
    this.getCardSpendTrend = function(cardId) {
      return TransactionHistoryFactory.getTransactionsByCard(cardId).then(function(transactions) {
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.toLocaleString('default', {month: 'short', year: 'numeric'});
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = 0;
          }
          monthlyMap[monthKey] += txn.amount;
        });
        var monthlyData = [];
        for (var month in monthlyMap) {
          monthlyData.push({month: month, spend: monthlyMap[month]});
        }
        return {cardId: cardId, monthlyData: monthlyData};
      });
    };
  }]);
})();