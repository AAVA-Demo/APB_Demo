(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('KpiCalculationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      var self = this;
      self.calculateKpis = function() {
        var deferred = $q.defer();
        CreditCardDataService.getAllCards()
          .then(function(cards) {
            var kpiData = {
              monthlySpend: 0,
              totalCreditLimit: 0,
              availableCredit: 0,
              outstandingAmount: 0,
              lastUpdated: new Date(),
              cardCount: cards.length
            };
            cards.forEach(function(card) {
              kpiData.monthlySpend += card.currentMonthSpend || 0;
              kpiData.totalCreditLimit += card.creditLimit || 0;
              kpiData.availableCredit += card.availableCredit || 0;
              kpiData.outstandingAmount += card.outstandingAmount || 0;
            });
            deferred.resolve(kpiData);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();