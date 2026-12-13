(function() {
  'use strict';
  angular.module('creditCard.cardManagement').service('CardSpendAnalysisService', [function() {
    var self = this;
    self.analyzeCardSpend = function(transactions) {
      var totalSpend = 0;
      var transactionCount = transactions.length;
      var currentMonth = new Date().getMonth();
      var currentYear = new Date().getFullYear();
      var monthlySpend = 0;
      transactions.forEach(function(txn) {
        totalSpend += txn.amount;
        var txnDate = new Date(txn.date);
        if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
          monthlySpend += txn.amount;
        }
      });
      return {
        cardId: transactions[0] ? transactions[0].cardId : null,
        totalSpend: totalSpend,
        monthlySpend: monthlySpend,
        utilizationPercentage: 0,
        transactionCount: transactionCount
      };
    };
  }]);
})();