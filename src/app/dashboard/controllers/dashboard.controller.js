(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'DashboardService', function($scope, DashboardService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function init() {
        DashboardService.loadDashboardData().then(function(data) {
          vm.kpiData = data;
          $scope.kpiData = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      init();
    }]);
})();