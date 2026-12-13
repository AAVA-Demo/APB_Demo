(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
    var vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.loadKPIs = function() {
      DashboardService.getKPIs().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(error) {
        console.error('Error loading KPIs:', error);
        vm.loading = false;
      });
    };
    vm.loadKPIs();
    var refreshInterval = $interval(function() {
      vm.loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();