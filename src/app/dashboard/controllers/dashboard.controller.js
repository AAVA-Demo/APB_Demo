(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', ['$scope', 'KpiAggregationService', 'AuthService', function($scope, KpiAggregationService, AuthService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      var userId = AuthService.getUserId();
      KpiAggregationService.getConsolidatedKpis(userId).then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard KPIs. Please try again.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();