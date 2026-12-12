(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', 'kpiCalculationService', 'creditCardDataService', function($scope, kpiCalculationService, creditCardDataService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function init() {
        creditCardDataService.getCardsSummary()
          .then(function(data) {
            vm.kpis = kpiCalculationService.calculateKPIs(data.cardsSummary, data.transactions);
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