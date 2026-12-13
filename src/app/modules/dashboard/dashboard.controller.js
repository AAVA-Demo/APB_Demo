(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['KPIService', '$scope', function(KPIService, $scope) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.refreshKPIs = function() {
        vm.loading = true;
        vm.error = null;
        KPIService.getKPIs().then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load KPI data. Please try again.';
          vm.loading = false;
        });
      };
      vm.refreshKPIs();
    }]);
})();