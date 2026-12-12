(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DataAggregationService', ['$q', 'CreditCardDataService', 'KPICalculationService', function($q, CreditCardDataService, KPICalculationService) {
      var vm = this;
      vm.getConsolidatedData = function(userId) {
        var deferred = $q.defer();
        var promises = {
          cards: CreditCardDataService.getAllCards(userId),
          transactions: CreditCardDataService.getTransactions(userId)
        };
        $q.all(promises)
          .then(function(results) {
            var kpis = KPICalculationService.calculateKPIs(results.cards, results.transactions);
            kpis.userId = userId;
            kpis.lastRefreshed = new Date();
            kpis.cardCount = results.cards.length;
            deferred.resolve(kpis);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();