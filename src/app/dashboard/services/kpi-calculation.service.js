(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('KpiCalculationService', [KpiCalculationService]);
  function KpiCalculationService() {
    this.calculateKpis = function(cardSummaries) {
      try {
        let monthlySpend = 0;
        let totalCreditLimit = 0;
        let availableCredit = 0;
        let outstandingAmount = 0;
        cardSummaries.forEach(function(card) {
          monthlySpend += card.currentMonthSpend || 0;
          totalCreditLimit += card.limit || 0;
          availableCredit += card.available || 0;
          outstandingAmount += card.outstanding || 0;
        });
        const utilizationPercentage = totalCreditLimit > 0 ? ((totalCreditLimit - availableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          utilizationPercentage: parseFloat(utilizationPercentage),
          lastUpdated: new Date()
        };
      } catch (error) {
        console.error('KPI calculation error:', error);
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          utilizationPercentage: 0,
          lastUpdated: new Date()
        };
      }
    };
  }
})();