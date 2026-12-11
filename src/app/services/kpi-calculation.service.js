angular.module('creditCardApp').factory('kpiCalculationService', ['creditCardService', 'transactionService', '$q', function(creditCardService, transactionService, $q) {
  var service = {
    calculateKPIs: function(userId) {
      var deferred = $q.defer();
      var kpis = {monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date(),cardCount:0};
      $q.all([
        creditCardService.getCardsSummary(userId),
        transactionService.getMonthlyTransactions(userId)
      ]).then(function(results) {
        var cardSummary = results[0];
        var txnData = results[1];
        kpis.totalCreditLimit = cardSummary.totalCreditLimit;
        kpis.availableCredit = cardSummary.availableCredit;
        kpis.outstandingAmount = cardSummary.outstandingAmount;
        kpis.cardCount = cardSummary.cardCount;
        kpis.monthlySpend = txnData.monthlySpend || 0;
        kpis.lastUpdated = new Date();
        deferred.resolve(kpis);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
  };
  return service;
}]);