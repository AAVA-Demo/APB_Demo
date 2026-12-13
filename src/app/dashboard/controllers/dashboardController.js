(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['CreditCardService', '$scope', '$q', function(CreditCardService, $scope, $q) {
      const vm = this;
      vm.loading = true;
      vm.dashboardData = null;
      vm.error = null;
      vm.init = function() {
        CreditCardService.getDashboardKPIs()
          .then(data => {
            vm.dashboardData = data;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      };
      vm.init();
    }]);
})();