(function() {
  'use strict';
  angular.module('creditCard.dashboard').factory('DashboardAggregatorService', ['$q', 'CreditCardService', 'TransactionService', function($q, CreditCardService, TransactionService) {
    var service = {
      getKPIs: getKPIs
    };
    return service;
    function getKPIs() {
      return $q.all({
        cardSummaries: CreditCardService.getCardSummaries(),
        monthlySpend: TransactionService.getMonthlySpend()
      }).then(function(results) {
        var cardSummaries = results.cardSummaries;
        var monthlySpend = results.monthlySpend;
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        cardSummaries.forEach(function(card) {
          totalCreditLimit += card.creditLimit;
          availableCredit += card.availableCredit;
          outstandingAmount += card.currentBalance;
        });
        var creditUtilization = totalCreditLimit > 0 ? (outstandingAmount / totalCreditLimit) * 100 : 0;
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          creditUtilization: creditUtilization.toFixed(2)
        };
      });
    }
  }]);
})();