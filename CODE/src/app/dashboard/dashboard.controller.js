(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['KPICalculationService', 'KPIDataFactory', '$interval', '$scope', function(KPICalculationService, KPIDataFactory, $interval, $scope) {
    var vm = this;
    vm.kpis = {};
    vm.isLoading = true;
    vm.error = null;
    function loadKPIs() {
      KPIDataFactory.getCardData().then(function(cardData) {
        vm.kpis = KPICalculationService.calculateKPIs(cardData);
        vm.isLoading = false;
      }, function(error) {
        vm.error = 'Failed to load KPI data';
        vm.isLoading = false;
      });
    }
    loadKPIs();
    var refreshInterval = $interval(loadKPIs, 30000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }]);
})();