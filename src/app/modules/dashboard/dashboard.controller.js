(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'dashboardService', function($scope, dashboardService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpiData = null;
      vm.init = function() {
        dashboardService.getKPIs()
          .then(function(kpiData) {
            vm.kpiData = kpiData;
            $scope.kpiData = kpiData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard error:', error);
          });
      };
      vm.refresh = function() {
        vm.loading = true;
        vm.error = null;
        vm.init();
      };
      vm.init();
    }]);
})();