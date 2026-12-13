(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'KpiAggregationService', function($scope, KpiAggregationService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpiData = null;
      function init() {
        KpiAggregationService.getKpiSummary()
          .then(function(kpiSummary) {
            vm.kpiData = kpiSummary;
            $scope.kpiData = kpiSummary;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      init();
    }]);
})();