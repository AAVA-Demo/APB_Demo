(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('DashboardService', ['CreditCardDataService', 'TransactionProcessingService', '$q', function(CreditCardDataService, TransactionProcessingService, $q) {
      var self = this;
      self.getKPIs = function() {
        var promises = {
          creditSummary: CreditCardDataService.getCreditSummary(),
          monthlySpend: TransactionProcessingService.getMonthlySpend()
        };
        return $q.all(promises).then(function(results) {
          return {
            monthlySpend: results.monthlySpend.monthlySpend,
            totalCreditLimit: results.creditSummary.totalCreditLimit,
            availableCredit: results.creditSummary.availableCredit,
            outstandingAmount: results.creditSummary.outstandingAmount,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();