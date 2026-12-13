(function() {
  'use strict';
  angular.module('creditCardApp').service('kpiAggregationService', ['creditCardDataFactory', '$q', function(creditCardDataFactory, $q) {
    this.getKPIs = function(userId) {
      const deferred = $q.defer();
      creditCardDataFactory.fetchCardSummary(userId).then(function(summary) {
        const kpis = {
          monthlySpend: summary.monthlySpend || 0,
          totalCreditLimit: summary.totalCreditLimit || 0,
          availableCredit: summary.availableCredit || 0,
          outstandingAmount: summary.outstandingAmount || 0,
          lastUpdated: new Date()
        };
        deferred.resolve(kpis);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();