(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('DashboardService', ['$q', 'CreditCardDataService', 'TransactionService', function($q, CreditCardDataService, TransactionService) {
      var service = {
        getKpiData: getKpiData
      };
      return service;

      function getKpiData() {
        var promises = {
          cards: CreditCardDataService.getAllCards(),
          transactions: TransactionService.getMonthlyTransactions()
        };
        return $q.all(promises)
          .then(function(results) {
            var cards = results.cards || [];
            var transactions = results.transactions || [];
            var totalCreditLimit = 0;
            var outstandingAmount = 0;
            cards.forEach(function(card) {
              totalCreditLimit += card.creditLimit || 0;
              outstandingAmount += card.balance || 0;
            });
            var monthlySpend = transactions.reduce(function(sum, txn) {
              return sum + (txn.amount || 0);
            }, 0);
            var availableCredit = totalCreditLimit - outstandingAmount;
            return {
              monthlySpend: monthlySpend,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              lastUpdated: new Date()
            };
          })
          .catch(function(error) {
            console.error('Error aggregating KPI data:', error);
            return {
              monthlySpend: 0,
              totalCreditLimit: 0,
              availableCredit: 0,
              outstandingAmount: 0,
              lastUpdated: new Date()
            };
          });
      }
    }]);
})();