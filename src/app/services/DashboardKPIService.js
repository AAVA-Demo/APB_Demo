(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardKPIService', ['KPICalculationService', function(KPICalculationService) {
      const self = this;
      self.kpiData = null;
      
      self.getKPIData = function() {
        return self.kpiData;
      };
      
      self.setKPIData = function(data) {
        self.kpiData = data;
      };
      
      self.refreshKPIData = function(cards) {
        return KPICalculationService.calculateKPIs(cards).then(function(kpis) {
          self.kpiData = kpis;
          return kpis;
        });
      };
    }]);
})();