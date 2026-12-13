(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['DataAggregationService', '$scope', function(DataAggregationService, $scope) {
      const vm = this;
      vm.loading = true;
      vm.dashboardData = null;
      vm.init = function() {
        DataAggregationService.getDashboardData()
          .then(function(data) {
            vm.dashboardData = data;
            $scope.dashboardData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
            console.error('Failed to load dashboard data', error);
          });
      };
      vm.init();
    }]);
})();