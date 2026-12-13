(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'KpiService', function($scope, KpiService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      
      function init() {
        KpiService.getKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      
      init();
    }]);
})();