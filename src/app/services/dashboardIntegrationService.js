(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('dashboardIntegrationService', [function() {
      var self = this;
      var kpiData = null;
      self.setKPIData = function(data) {
        kpiData = data;
      };
      self.getKPIData = function() {
        return kpiData;
      };
      self.calculateKPIs = function(cards) {
        var kpis = {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0
        };
        cards.forEach(function(card) {
          kpis.totalMonthlySpend += card.monthlySpend || 0;
          kpis.totalCreditLimit += card.totalLimit || 0;
          kpis.totalAvailableCredit += card.availableCredit || 0;
          kpis.totalOutstanding += card.outstandingAmount || 0;
        });
        self.setKPIData(kpis);
        return kpis;
      };
    }]);
})();