(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['CardDataService', '$q', function(CardDataService, $q) {
    var self = this;
    self.calculateKPIs = function(userId) {
      return CardDataService.fetchAllCards(userId).then(function(cards) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        cards.forEach(function(card) {
          kpis.monthlySpend += card.currentMonthSpend || 0;
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.outstandingAmount || 0;
        });
        return kpis;
      });
    };
  }]);
})();