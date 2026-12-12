(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', '$interval', 'AuthenticationService', 'DataAggregationService', 'KPICalculationService', function($scope, $interval, AuthenticationService, DataAggregationService, KPICalculationService) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.refreshInterval = null;
      vm.init = function() {
        AuthenticationService.authenticateUser()
          .then(function(authData) {
            vm.user = authData.user;
            return vm.loadKPIs();
          })
          .catch(function(error) {
            vm.error = 'Authentication failed';
            vm.loading = false;
          });
        vm.refreshInterval = $interval(function() {
          vm.loadKPIs();
        }, 300000);
      };
      vm.loadKPIs = function() {
        vm.loading = true;
        return DataAggregationService.getConsolidatedData(vm.user.userId)
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPIs';
            vm.loading = false;
          });
      };
      vm.refresh = function() {
        vm.loadKPIs();
      };
      $scope.$on('$destroy', function() {
        if (vm.refreshInterval) {
          $interval.cancel(vm.refreshInterval);
        }
      });
      vm.init();
    }]);
})();