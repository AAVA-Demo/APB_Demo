(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', DashboardController);
  DashboardController.$inject = ['CreditCardDataFactory', 'KPICalculationService', '$scope', '$interval'];
  function DashboardController(CreditCardDataFactory, KPICalculationService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = false;
    vm.lastUpdated = null;
    activate();
    function activate() {
      loadDashboardData();
      var refreshInterval = $interval(loadDashboardData, 60000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }
    function loadDashboardData() {
      vm.loading = true;
      CreditCardDataFactory.getDashboardData().then(function(data) {
        vm.kpis = KPICalculationService.validateKPIs(data);
        vm.lastUpdated = vm.kpis.lastUpdated;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
  }
})();