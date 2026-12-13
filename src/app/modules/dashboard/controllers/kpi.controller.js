(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('KpiController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;

      activate();

      function activate() {
        loadKpiData();
        var refreshInterval = $interval(loadKpiData, 300000);
        $scope.$on('$destroy', function() {
          $interval.cancel(refreshInterval);
        });
      }

      function loadKpiData() {
        vm.loading = true;
        vm.error = null;
        DashboardService.getKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
    }]);
})();