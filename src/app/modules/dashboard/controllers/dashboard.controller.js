(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'DataAggregationService', 'AuthService', function($scope, $interval, DataAggregationService, AuthService) {
      var vm = this;
      vm.kpis = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0,
        lastRefreshed: null
      };
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        if (!AuthService.verifyAuth()) {
          vm.error = 'Authentication required';
          vm.loading = false;
          return;
        }
        DataAggregationService.getAggregatedKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      loadKPIs();
      var refreshInterval = $interval(loadKPIs, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();