(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardKpiController', ['$scope', 'KpiDataService', 'KpiPollingFactory', 'NotificationService', function($scope, KpiDataService, KpiPollingFactory, NotificationService) {
      const vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.lastRefresh = null;
      let pollingPromise = null;
      vm.init = function() {
        vm.loadKpiData();
        pollingPromise = KpiPollingFactory.startPolling(function(data) {
          vm.kpiData = data;
          vm.lastRefresh = new Date();
        }, 30000);
      };
      vm.loadKpiData = function() {
        vm.loading = true;
        KpiDataService.getKpiSummary()
          .then(function(data) {
            vm.kpiData = data;
            vm.lastRefresh = new Date();
            vm.loading = false;
          })
          .catch(function(error) {
            NotificationService.showError('Failed to load KPI data');
            vm.loading = false;
          });
      };
      $scope.$on('$destroy', function() {
        KpiPollingFactory.stopPolling(pollingPromise);
      });
      vm.init();
    }]);
})();