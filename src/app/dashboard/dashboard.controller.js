(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['DashboardService', 'RefreshService', '$scope', function(DashboardService, RefreshService, $scope) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.lastUpdated = null;
      vm.refreshKPIs = refreshKPIs;
      init();
      function init() {
        loadKPIs();
        RefreshService.startAutoRefresh(loadKPIs);
        $scope.$on('$destroy', function() {
          RefreshService.stopAutoRefresh();
        });
      }
      function loadKPIs() {
        vm.loading = true;
        DashboardService.getKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.lastUpdated = kpis.lastUpdated;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
          });
      }
      function refreshKPIs() {
        loadKPIs();
      }
    }]);
})();