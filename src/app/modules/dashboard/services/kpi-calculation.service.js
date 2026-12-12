(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('KpiCalculationService', ['CardDataService', 'TransactionService', 'KPI', '$q', function(CardDataService, TransactionService, KPI, $q) {
    var self = this;
    self.refreshKPIs = function() {
      var deferred = $q.defer();
      $q.all([
        CardDataService.getCardSummary(),
        TransactionService.getMonthlyTransactions()
      ]).then(function(results) {
        var cardSummary = results[0];
        var txnSummary = results[1];
        var kpis = [
          new KPI('Monthly Spend', txnSummary.monthlySpend, 'USD', 'up', 'glyphicon-credit-card'),
          new KPI('Total Credit Limit', cardSummary.totalLimit, 'USD', 'neutral', 'glyphicon-piggy-bank'),
          new KPI('Available Credit', cardSummary.availableCredit, 'USD', 'neutral', 'glyphicon-ok-circle'),
          new KPI('Outstanding Amount', txnSummary.outstanding, 'USD', 'down', 'glyphicon-exclamation-sign')
        ];
        deferred.resolve({
          kpis: kpis,
          lastUpdated: new Date()
        });
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();