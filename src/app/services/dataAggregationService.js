(function() {
  'use strict';
  angular.module('creditCardApp').service('dataAggregationService', ['$q', 'creditCardService', 'transactionProcessingService', function($q, creditCardService, transactionProcessingService) {
    var cache = null;
    var cacheTime = null;
    var TTL = 60000;
    this.getKPIData = function(userId) {
      if (cache && cacheTime && (Date.now() - cacheTime < TTL)) {
        return $q.resolve(cache);
      }
      var deferred = $q.defer();
      $q.all([
        creditCardService.fetchCards(userId),
        transactionProcessingService.fetchMonthlyData(userId)
      ]).then(function(results) {
        var cards = results[0];
        var txnData = results[1];
        var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        var kpiData = {
          userId: userId,
          monthlySpend: txnData.monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstandingAmount: txnData.outstandingAmount,
          cards: cards,
          lastUpdated: new Date()
        };
        cache = kpiData;
        cacheTime = Date.now();
        deferred.resolve(kpiData);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.invalidateCache = function() {
      cache = null;
      cacheTime = null;
    };
  }]);
})();