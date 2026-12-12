(function() {
  'use strict';
  angular.module('app.dashboard').service('DashboardService', ['CreditCardDataFactory', 'KpiAggregationService', '$q', function(CreditCardDataFactory, KpiAggregationService, $q) {
    var self = this;
    self.loadKpis = function() {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards().then(function(cards) {
        var kpis = KpiAggregationService.aggregateKpis(cards);
        deferred.resolve(kpis);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();