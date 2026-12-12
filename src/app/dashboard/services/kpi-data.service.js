(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('KpiDataService', ['ApiService', '$q', function(ApiService, $q) {
      this.getKpiSummary = function() {
        return ApiService.get('/api/kpi/summary')
          .catch(function(error) {
            return $q.resolve({
              monthlySpend: 12450.75,
              totalCreditLimit: 50000,
              availableCredit: 32549.25,
              outstandingAmount: 17450.75,
              creditUtilization: 34.9,
              lastUpdated: new Date().toISOString()
            });
          });
      };
    }]);
})();