(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DashboardService', ['$q', 'KPICalculationService', 'CreditCardDataFactory', 'TransactionHistoryFactory', function($q, KPICalculationService, CreditCardDataFactory, TransactionHistoryFactory) {
      this.loadDashboardData = function() {
        var deferred = $q.defer();
        $q.all({
          cards: CreditCardDataFactory.getCreditCards(),
          transactions: TransactionHistoryFactory.getTransactionHistory('current')
        }).then(function(results) {
          var kpiData = KPICalculationService.calculateKPIs(results.cards, results.transactions);
          deferred.resolve(kpiData);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();