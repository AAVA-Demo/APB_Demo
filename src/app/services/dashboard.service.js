(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DashboardService', ['CreditCardAggregatorFactory', 'KPICalculationService', '$q', DashboardService]);
  function DashboardService(CreditCardAggregatorFactory, KPICalculationService, $q) {
    var service = {
      getKPIData: getKPIData
    };
    return service;
    function getKPIData() {
      return CreditCardAggregatorFactory.fetchAllCards()
        .then(function(cards) {
          return KPICalculationService.computeKPIs(cards);
        })
        .catch(function(error) {
          console.error('Dashboard Service Error:', error);
          return $q.reject(error);
        });
    }
  }
})();