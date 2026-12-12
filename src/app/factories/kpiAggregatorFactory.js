(function() {
  'use strict';
  angular.module('creditCardApp').factory('kpiAggregatorFactory', [function() {
    return {
      aggregateKPIs: function(cardData, transactionData) {
        var totalCreditLimit = 0;
        var outstandingAmount = 0;
        cardData.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          outstandingAmount += card.outstandingAmount || card.balance || 0;
        });
        var availableCredit = totalCreditLimit - outstandingAmount;
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var monthlySpend = 0;
        transactionData.forEach(function(txn) {
          var txnDate = new Date(txn.date);
          if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
            monthlySpend += txn.amount;
          }
        });
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount
        };
      }
    };
  }]);
})();