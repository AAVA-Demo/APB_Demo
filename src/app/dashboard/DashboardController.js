(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['$scope', 'DashboardService', 'AuthService', 'kpiData', function($scope, DashboardService, AuthService, kpiData) {
    var vm = this;
    vm.kpiData = kpiData;
    vm.userId = AuthService.getCurrentUserId();
    vm.loading = false;
    vm.error = null;
    var refreshInterval = DashboardService.startAutoRefresh(vm.userId, function(data) {
      $scope.$apply(function() {
        vm.kpiData = data;
      });
    });
    $scope.$on('$destroy', function() {
      DashboardService.stopAutoRefresh(refreshInterval);
    });
  }]);
})();