(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('TrendAnalyticsService', TrendAnalyticsService);
  TrendAnalyticsService.$inject = ['TransactionApiFactory', '$filter'];
  function TrendAnalyticsService(TransactionApiFactory, $filter) {
    var vm = this;
    vm.getMonthlyTrends = function(cardId) {
      return TransactionApiFactory.fetchTransactions(cardId).then(function(response) {
        var transactions = response.transactions || [];
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = {month: monthKey, totalSpent: 0, transactionCount: 0};
          }
          monthlyMap[monthKey].totalSpent += txn.amount;
          monthlyMap[monthKey].transactionCount += 1;
        });
        var trends = Object.keys(monthlyMap).map(function(key) {
          return monthlyMap[key];
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return trends;
      });
    };
  }
})();