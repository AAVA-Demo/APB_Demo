(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiAggregationService', ['CreditCardApiFactory', '$q', function(CreditCardApiFactory, $q) {
    var self = this;
    var cache = null;
    var cacheTime = null;
    var TTL = 60000;
    self.getKpiData = function() {
      if (cache && cacheTime && (Date.now() - cacheTime < TTL)) {
        return $q.resolve(cache);
      }
      return CreditCardApiFactory.query().$promise.then(function(cards) {
        var kpiData = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          lastUpdated: new Date()
        };
        cards.forEach(function(card) {
          kpiData.totalCreditLimit += card.creditLimit || 0;
          kpiData.totalAvailableCredit += card.availableCredit || 0;
          kpiData.totalOutstanding += card.outstandingAmount || 0;
          kpiData.monthlySpend += card.currentBalance || 0;
        });
        cache = kpiData;
        cacheTime = Date.now();
        return kpiData;
      });
    };
  }]);
})();