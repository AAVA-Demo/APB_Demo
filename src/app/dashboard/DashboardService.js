(function() {
  'use strict';
  angular.module('dashboardModule', []).service('DashboardService', ['CreditCardDataService', 'DataAggregationFactory', function(CreditCardDataService, DataAggregationFactory) {
    this.loadKPIs = function() {
      return CreditCardDataService.getAllCardSummaries().then(function(summaries) {
        return DataAggregationFactory.computePortfolioKPIs(summaries);
      });
    };
  }]);
})();