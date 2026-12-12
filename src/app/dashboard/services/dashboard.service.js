(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dashboardService', ['creditCardDataFactory', '$q', function(creditCardDataFactory, $q) {
      var self = this;
      var cachedKPIs = null;
      self.getKPIs = function() {
        var deferred = $q.defer();
        creditCardDataFactory.query().$promise.then(function(cardSummaries) {
          var kpis = self.aggregateKPIs(cardSummaries);
          cachedKPIs = kpis;
          deferred.resolve(kpis);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.aggregateKPIs = function(cardSummaries) {
        var totalCreditLimit = 0;
        var totalOutstanding = 0;
        var totalMonthlySpend = 0;
        angular.forEach(cardSummaries, function(card) {
          totalCreditLimit += card.creditLimit || 0;
          totalOutstanding += card.outstandingAmount || card.balance || 0;
          totalMonthlySpend += card.monthlySpend || card.currentMonthSpend || 0;
        });
        return {
          monthlySpend: totalMonthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: totalCreditLimit - totalOutstanding,
          outstandingAmount: totalOutstanding,
          lastUpdated: new Date()
        };
      };
      self.refreshKPIs = function() {
        return self.getKPIs();
      };
    }]);
})();