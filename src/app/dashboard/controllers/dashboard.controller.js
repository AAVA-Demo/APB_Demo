(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', '$interval', 'kpiService', 'notificationService', function($scope, $interval, kpiService, notificationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.lastUpdated = null;
      var refreshInterval;
      
      vm.init = function() {
        vm.loadKPIs();
        refreshInterval = $interval(function() {
          vm.loadKPIs();
        }, 30000);
      };
      
      vm.loadKPIs = function() {
        vm.loading = true;
        kpiService.getKPIs()
          .then(function(data) {
            vm.kpis = data;
            vm.lastUpdated = new Date();
            vm.loading = false;
          })
          .catch(function(error) {
            notificationService.showError('Failed to load dashboard KPIs');
            vm.loading = false;
          });
      };
      
      vm.refresh = function() {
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