(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'KPIAggregationService', function($scope, KPIAggregationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        KPIAggregationService.getKPIs()
          .then(function(data) {
            vm.kpis = data;
            $scope.kpis = [
              { label: 'Monthly Spend', value: data.monthlySpend, icon: 'glyphicon-credit-card', class: 'primary' },
              { label: 'Total Credit Limit', value: data.totalCreditLimit, icon: 'glyphicon-stats', class: 'success' },
              { label: 'Available Credit', value: data.availableCredit, icon: 'glyphicon-ok-circle', class: 'info' },
              { label: 'Outstanding Amount', value: data.outstandingAmount, icon: 'glyphicon-exclamation-sign', class: 'warning' }
            ];
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      vm.init();
    }]);
})();