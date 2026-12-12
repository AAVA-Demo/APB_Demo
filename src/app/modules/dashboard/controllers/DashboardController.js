(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'DashboardService', function($scope, DashboardService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.refreshInterval = null;
      vm.init = function() {
        vm.loadData();
        vm.refreshInterval = setInterval(function() {
          vm.loadData();
        }, 60000);
      };
      vm.loadData = function() {
        vm.loading = true;
        vm.error = null;
        DashboardService.loadDashboardData()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard error:', error);
            $scope.$apply();
          });
      };
      $scope.$on('$destroy', function() {
        if (vm.refreshInterval) {
          clearInterval(vm.refreshInterval);
        }
      });
      vm.init();
    }]);
})();