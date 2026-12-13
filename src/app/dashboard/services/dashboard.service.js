(function() {
  'use strict';
  angular.module('app.dashboard').service('DashboardService', ['CreditCardDataFactory', 'KPICalculationService', '$q', function(CreditCardDataFactory, KPICalculationService, $q) {
    var self = this;
    self.loadKPIs = function(userId) {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards(userId).then(function(cards) {
        var kpis = KPICalculationService.calculateAggregatedKPIs(cards);
        deferred.resolve(kpis);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();