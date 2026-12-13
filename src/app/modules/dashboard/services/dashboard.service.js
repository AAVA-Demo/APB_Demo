(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('DashboardService', ['CreditCardDataService', 'DataAggregationService', 'KpiCalculationService', '$q', function(CreditCardDataService, DataAggregationService, KpiCalculationService, $q) {
    var cachedKpis = null;
    this.getKpiData = function(forceRefresh) {
      if (cachedKpis && !forceRefresh) {
        return $q.resolve(cachedKpis);
      }
      return CreditCardDataService.fetchCardSummary().then(function(cardData) {
        var aggregated = DataAggregationService.aggregatePortfolio(cardData);
        var kpis = KpiCalculationService.calculateKpis(aggregated);
        cachedKpis = kpis;
        return kpis;
      });
    };
    this.refreshKpiData = function() {
      return this.getKpiData(true);
    };
  }]);
})();