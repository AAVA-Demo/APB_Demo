(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['$scope', 'authService', 'dataAggregationService', 'kpiCalculationService', function($scope, authService, dataAggregationService, kpiCalculationService) {
      var vm = this;
      vm.loading = true;
      vm.kpis = [];
      vm.summary = null;
      vm.init = function() {
        authService.verifySession()
          .then(function() {
            var userId = authService.getUserId();
            return dataAggregationService.getConsolidatedData(userId);
          })
          .then(function(summary) {
            vm.summary = summary;
            vm.kpis = kpiCalculationService.calculateKPIs(summary.cards);
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function() {
            vm.loading = false;
            vm.error = 'Failed to load dashboard data';
            $scope.$apply();
          });
      };
      vm.init();
    }]);
})();