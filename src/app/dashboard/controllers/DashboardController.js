(function() {
  'use strict';
  angular.module('dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIService', function($scope, $interval, KPIService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIData() {
        vm.loading = true;
        KPIService.getKPIDashboard().then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadKPIData();
      var refreshInterval = $interval(function() {
        KPIService.getKPIDashboard().then(function(data) {
          vm.kpiData = data;
        });
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();