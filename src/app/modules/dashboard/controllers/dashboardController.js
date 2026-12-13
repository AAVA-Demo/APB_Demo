(function() {
  'use strict';
  angular.module('dashboard')
    .controller('DashboardController', ['dashboardService', '$scope', function(dashboardService, $scope) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;

      activate();

      function activate() {
        dashboardService.getKPIs()
          .then(function(data) {
            vm.kpis = data;
            $scope.kpis = data;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Error loading KPIs:', error);
            vm.loading = false;
          });
      }
    }]);
})();