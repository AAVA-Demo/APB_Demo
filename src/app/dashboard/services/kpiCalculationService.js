(function() {
  'use strict';
  angular.module('dashboard.module').service('kpiCalculationService', KpiCalculationService);
  KpiCalculationService.$inject = [];
  function KpiCalculationService() {
    var vm = this;
    vm.calculateKPIs = calculateKPIs;
    function calculateKPIs(monthlySpend, cardData) {
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstandingAmount = 0;
      angular.forEach(cardData, function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstandingAmount += card.outstandingAmount || 0;
      });
      var creditUtilization = totalCreditLimit > 0 ? (totalOutstandingAmount / totalCreditLimit) * 100 : 0;
      return {
        monthlySpend: monthlySpend.totalSpend || 0,
        totalCreditLimit: totalCreditLimit,
        availableCredit: totalAvailableCredit,
        outstandingAmount: totalOutstandingAmount,
        creditUtilization: creditUtilization.toFixed(2),
        lastUpdated: new Date()
      };
    }
  }
})();