(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', 'AuthService', function($scope, $interval, KPIAggregationService, AuthService) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.lastRefresh = null;
      var refreshInterval;
      
      vm.init = function() {
        AuthService.validateSession().then(function() {
          vm.loadKPIs();
          refreshInterval = $interval(function() {
            vm.loadKPIs();
          }, 60000);
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      };
      
      vm.loadKPIs = function() {
        vm.loading = true;
        KPIAggregationService.getKPIs(AuthService.getUserId())
          .then(function(data) {
            vm.kpis = data;
            vm.lastRefresh = new Date();
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load KPI data';
            vm.loading = false;
          });
      };
      
      vm.manualRefresh = function() {
        vm.loadKPIs();
      };
      
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      
      vm.init();
    }]);
})();