(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['CreditCardService', '$scope', '$interval', function(CreditCardService, $scope, $interval) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      vm.loadKPIs = function() {
        CreditCardService.getDashboardKPIs().then(
          function(data) {
            vm.kpis = data;
            vm.loading = false;
          },
          function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          }
        );
      };
      vm.loadKPIs();
      refreshInterval = $interval(function() {
        vm.loadKPIs();
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
  angular.module('creditCard.dashboard').controller('DashboardController').$inject = ['CreditCardService', '$scope', '$interval'];
})();