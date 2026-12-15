(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'DashboardApiService', 'DashboardRefreshService', function($scope, DashboardApiService, DashboardRefreshService) {
      var vm = this;
      vm.dashboardData = null;
      vm.loading = true;
      vm.userId = 'user123';
      vm.init = function() {
        vm.loadDashboard();
        DashboardRefreshService.startAutoRefresh(vm.userId, function(data) {
          $scope.$apply(function() {
            vm.dashboardData = data;
          });
        }, 30);
      };
      vm.loadDashboard = function() {
        vm.loading = true;
        DashboardApiService.getDashboardData(vm.userId).then(function(data) {
          vm.dashboardData = data;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Failed to load dashboard:', error);
          vm.loading = false;
        });
      };
      $scope.$on('$destroy', function() {
        DashboardRefreshService.stopAutoRefresh();
      });
      vm.init();
    }]);
})();