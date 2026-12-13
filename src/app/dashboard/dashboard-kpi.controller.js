(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardKPIController', ['KPIAggregationService', '$scope', function(KPIAggregationService, $scope) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.init = function() {
      vm.fetchKPIs('user123');
    };
    vm.fetchKPIs = function(userId) {
      vm.loading = true;
      KPIAggregationService.fetchKPIs(userId).then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }, function(error) {
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();