(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'CardAggregationService', 'KPICalculatorFactory', function($scope, CardAggregationService, KPICalculatorFactory) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpis = {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0
      };
      vm.init = function() {
        CardAggregationService.getCardSummary()
          .then(function(data) {
            if (data.totalMonthlySpend !== undefined) {
              vm.kpis = {
                totalMonthlySpend: data.totalMonthlySpend,
                totalCreditLimit: data.totalCreditLimit,
                totalAvailableCredit: data.totalAvailableCredit,
                totalOutstanding: data.totalOutstanding
              };
            } else {
              vm.kpis = KPICalculatorFactory.calculateKPIs(data);
            }
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again later.';
            vm.loading = false;
          });
      };
      vm.init();
    }]);
})();