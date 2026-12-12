(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', KPIAggregationService);
  KPIAggregationService.$inject = ['CreditCardDataFactory', 'TransactionProcessingService', '$q'];
  function KPIAggregationService(CreditCardDataFactory, TransactionProcessingService, $q) {
    this.getKPIs = function() {
      var deferred = $q.defer();
      var kpiData = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0,
        lastUpdated: new Date()
      };
      $q.all([
        CreditCardDataFactory.getAllCards(),
        TransactionProcessingService.getMonthlySpend()
      ]).then(function(results) {
        var cards = results[0];
        var monthlyData = results[1];
        kpiData.monthlySpend = monthlyData.monthlySpend;
        kpiData.outstandingAmount = monthlyData.outstandingAmount;
        cards.forEach(function(card) {
          kpiData.totalCreditLimit += card.creditLimit;
          kpiData.availableCredit += card.availableCredit;
        });
        deferred.resolve(kpiData);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();