(function() {
  'use strict';
  angular.module('kpiDashboardModule')
    .controller('KPIDashboardController', ['$scope', '$interval', 'DashboardAPIService', 'AuthService', function($scope, $interval, DashboardAPIService, AuthService) {
      var vm = this;
      vm.kpiData = {};
      vm.isLoading = true;
      vm.autoRefreshEnabled = false;
      var refreshInterval;
      function loadKPIs() {
        var userId = AuthService.getUserId();
        DashboardAPIService.getKPIs(userId).then(function(data) {
          vm.kpiData = data;
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.lastError = 'Failed to load dashboard data';
        });
      }
      loadKPIs();
      vm.refreshKPIs = function() {
        vm.isLoading = true;
        loadKPIs();
      };
      vm.toggleAutoRefresh = function() {
        vm.autoRefreshEnabled = !vm.autoRefreshEnabled;
        if (vm.autoRefreshEnabled) {
          refreshInterval = $interval(function() {
            loadKPIs();
          }, 30000);
        } else {
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
          }
        }
      };
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();