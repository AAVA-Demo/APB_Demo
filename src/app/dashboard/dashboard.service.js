(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['$q', 'ApiService', function($q, ApiService) {
      this.getKpiData = function() {
        return ApiService.get('/dashboard/kpis')
          .catch(function() {
            return $q.resolve({
              monthlySpend: 12450.75,
              totalCreditLimit: 50000,
              availableCredit: 32549.25,
              outstandingAmount: 17450.75
            });
          });
      };
    }]);
})();