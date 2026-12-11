(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', '$interval', 'dataAggregationService', function($scope, $interval, dataAggregationService) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    function loadKPIData() {
      vm.loading = true;
      dataAggregationService.getKPIData('user123').then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIData();
    var refreshInterval = $interval(function() {
      dataAggregationService.invalidateCache();
      loadKPIData();
    }, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    vm.refresh = function() {
      dataAggregationService.invalidateCache();
      loadKPIData();
    };
  }]);
})();