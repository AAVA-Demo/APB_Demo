(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPICalculationService', ['$filter', function($filter) {
      var vm = this;
      vm.calculateKPIs = function(cards, transactions) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        cards.forEach(function(card) {
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.outstandingAmount || 0;
        });
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        transactions.forEach(function(trans) {
          var transDate = new Date(trans.transactionDate);
          if (transDate.getMonth() === currentMonth && transDate.getFullYear() === currentYear && trans.transactionType === 'debit') {
            kpis.monthlySpend += trans.amount || 0;
          }
        });
        return kpis;
      };
    }]);
})();