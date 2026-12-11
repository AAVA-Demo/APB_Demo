(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionDataService', 'KPIModel', function($q, CreditCardDataFactory, TransactionDataService, KPIModel) {
      var self = this;
      self.getKPIs = function() {
        var deferred = $q.defer();
        $q.all([
          CreditCardDataFactory.getAllCards(),
          TransactionDataService.getMonthlyTransactions()
        ]).then(function(results) {
          var cards = results[0];
          var transactions = results[1];
          var kpi = new KPIModel();
          kpi.totalCreditLimit = 0;
          kpi.outstandingAmount = 0;
          kpi.availableCredit = 0;
          kpi.monthlySpend = 0;
          angular.forEach(cards, function(card) {
            kpi.totalCreditLimit += card.creditLimit;
            kpi.outstandingAmount += card.outstandingAmount;
            kpi.availableCredit += card.availableCredit;
          });
          angular.forEach(transactions, function(txn) {
            kpi.monthlySpend += txn.amount;
          });
          kpi.lastUpdated = new Date();
          deferred.resolve(kpi);
        }).catch(function(error) {
          toastr.error('Failed to load KPI data');
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();