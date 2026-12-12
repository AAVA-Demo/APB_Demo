(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', function($scope, $interval, DashboardService) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.lastUpdated = null;
      function loadKpiData() {
        vm.loading = true;
        DashboardService.getKpiData().then(function(data) {
          vm.kpiData = data;
          vm.lastUpdated = new Date();
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
      }
      loadKpiData();
      var refreshInterval = $interval(loadKpiData, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
    }]);
})();