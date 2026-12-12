(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dashboardService', ['$q', 'creditCardDataFactory', 'transactionService', function($q, creditCardDataFactory, transactionService) {
      var vm = this;
      vm.getKPIs = function() {
        var promises = {
          cards: creditCardDataFactory.fetchAllCards(),
          monthlySpend: transactionService.getMonthlySpend()
        };
        return $q.all(promises)
          .then(function(results) {
            var cards = results.cards;
            var monthlySpend = results.monthlySpend;
            var totalCreditLimit = cards.reduce(function(sum, card) {
              return sum + card.creditLimit;
            }, 0);
            var outstandingAmount = cards.reduce(function(sum, card) {
              return sum + card.currentBalance;
            }, 0);
            var availableCredit = totalCreditLimit - outstandingAmount;
            return new KPI({
              monthlySpend: monthlySpend,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              lastUpdated: new Date()
            });
          });
      };
    }]);
})();