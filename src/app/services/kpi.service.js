(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      var self = this;
      self.getKPIs = function() {
        var deferred = $q.defer();
        CreditCardDataFactory.fetchAllCards().then(function(cards) {
          var kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date()
          };
          cards.forEach(function(card) {
            kpis.monthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.availableCredit += card.availableCredit || 0;
            kpis.outstandingAmount += card.outstandingAmount || 0;
          });
          deferred.resolve(kpis);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();