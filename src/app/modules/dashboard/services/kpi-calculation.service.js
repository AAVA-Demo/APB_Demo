(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('KpiCalculationService', ['$filter', function($filter) {
    this.calculateKpis = function(aggregatedData) {
      return {
        monthlySpend: aggregatedData.totalMonthlySpend,
        totalCreditLimit: aggregatedData.totalCreditLimit,
        availableCredit: aggregatedData.totalAvailableCredit,
        outstandingAmount: aggregatedData.totalOutstanding,
        lastUpdated: new Date()
      };
    };
  }]);
})();