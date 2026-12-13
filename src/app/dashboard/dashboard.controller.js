(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', 'KpiAggregationService', function($scope, KpiAggregationService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpiData = {};
      vm.init = function() {
        KpiAggregationService.getKpis().then(function(data) {
          vm.kpiData = data;
          $scope.kpiData = data;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
      };
      vm.refresh = function() {
        vm.loading = true;
        vm.error = null;
        vm.init();
      };
      vm.init();
    }]);
})();