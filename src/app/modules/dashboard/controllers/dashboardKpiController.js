(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardKpiController', ['$scope', 'CreditCardApiService', function($scope, CreditCardApiService) {
      const vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.refresh = refresh;
      init();
      function init() {
        loadKpis();
      }
      function loadKpis() {
        vm.loading = true;
        vm.error = null;
        CreditCardApiService.getKpis()
          .then(function(data) {
            vm.kpiData = data;
            $scope.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPI data';
            vm.loading = false;
          });
      }
      function refresh() {
        loadKpis();
      }
    }]);
})();