(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['KPICalculationService', 'AuthService', '$scope', '$interval', function(KPICalculationService, AuthService, $scope, $interval) {
      var vm = this;
      vm.kpis = [];
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        var userId = AuthService.getUserId();
        KPICalculationService.calculateKPIs(userId)
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard KPIs';
            vm.loading = false;
          });
      }
      loadKPIs();
      var refreshInterval = $interval(loadKPIs, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();