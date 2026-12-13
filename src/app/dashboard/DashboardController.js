(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['CreditCardDataService', 'KPICalculationService', 'DashboardKPIService', '$scope', function(CreditCardDataService, KPICalculationService, DashboardKPIService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.kpiSummary = null;
      vm.loading = true;
      
      vm.init = function() {
        CreditCardDataService.getAllCards().then(function(cards) {
          vm.cards = cards;
          return KPICalculationService.calculateKPIs(cards);
        }).then(function(kpis) {
          vm.kpiSummary = kpis;
          DashboardKPIService.setKPIData(kpis);
          vm.loading = false;
        }).catch(function(error) {
          console.error('Error loading dashboard:', error);
          vm.loading = false;
        });
      };
      
      vm.init();
    }]);
})();