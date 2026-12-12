(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('FinancialAggregationService', ['$q', 'CreditCardDataFactory', 'KPICalculationService', function($q, CreditCardDataFactory, KPICalculationService) {
      var self = this;
      self.getAggregatedData = function(userId) {
        var deferred = $q.defer();
        CreditCardDataFactory.getAllCards(userId).then(function(cards) {
          var kpis = KPICalculationService.calculateKPIs(cards);
          deferred.resolve({
            userId: userId,
            kpis: kpis,
            cards: cards,
            lastUpdated: new Date()
          });
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();