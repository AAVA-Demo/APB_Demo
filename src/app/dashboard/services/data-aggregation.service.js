(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DataAggregationService', ['CreditCardApiFactory', 'KpiCalculationService', '$q', function(CreditCardApiFactory, KpiCalculationService, $q) {
      this.fetchAllCards = function() {
        return CreditCardApiFactory.getCards();
      };
      this.aggregateKpiData = function() {
        const deferred = $q.defer();
        this.fetchAllCards().then(function(cards) {
          const kpiData = KpiCalculationService.calculateKpis(cards);
          deferred.resolve(kpiData);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();