(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['KpiAggregationService', 'NotificationService', '$scope', DashboardController]);
  function DashboardController(KpiAggregationService, NotificationService, $scope) {
    var vm = this;
    vm.kpiData = {};
    vm.isLoading = true;
    vm.init = function() {
      KpiAggregationService.getKpiData()
        .then(function(data) {
          vm.kpiData = data;
          vm.isLoading = false;
        })
        .catch(function(error) {
          vm.isLoading = false;
          NotificationService.showError('Failed to load dashboard data');
        });
    };
    vm.init();
  }
})();