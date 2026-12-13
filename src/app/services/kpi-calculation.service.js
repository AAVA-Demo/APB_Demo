(function() {
  'use strict';
  angular.module('creditCardApp').service('KPICalculationService', KPICalculationService);
  function KPICalculationService() {
    this.validateKPIs = function(dashboardData) {
      if (!dashboardData || !dashboardData.kpis) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date().toISOString()
        };
      }
      var kpis = dashboardData.kpis;
      return {
        monthlySpend: kpis.monthlySpend || 0,
        totalCreditLimit: kpis.totalCreditLimit || 0,
        availableCredit: kpis.availableCredit || 0,
        outstandingAmount: kpis.outstandingAmount || 0,
        lastUpdated: kpis.lastUpdated || new Date().toISOString()
      };
    };
  }
})();