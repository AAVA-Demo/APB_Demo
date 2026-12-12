(function() {
  'use strict';
  angular.module('creditCardApp').service('KPICalculationService', KPICalculationService);
  KPICalculationService.$inject = ['TransactionService'];
  function KPICalculationService(TransactionService) {
    var vm = this;
    vm.calculateKPIs = function(cards, transactions) {
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstandingAmount = 0;
      cards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstandingAmount += card.outstandingAmount || 0;
      });
      var currentMonth = new Date().getMonth();
      var currentYear = new Date().getFullYear();
      var monthlySpend = transactions.filter(function(t) {
        var tDate = new Date(t.transactionDate);
        return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
      }).reduce(function(sum, t) {
        return sum + (t.amount || 0);
      }, 0);
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstandingAmount: totalOutstandingAmount,
        calculatedAt: new Date().toISOString()
      };
    };
  }
})();