(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DashboardService', ['$q', 'CreditCardDataService', 'KpiCalculatorFactory', function($q, CreditCardDataService, KpiCalculatorFactory) {
      this.getKpiData = function() {
        return CreditCardDataService.fetchAllCards().then(function(cards) {
          return KpiCalculatorFactory.calculateKpis(cards);
        });
      };
    }]);
})();