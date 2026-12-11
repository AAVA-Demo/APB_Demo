(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('DashboardService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      var self = this;
      self.getKPIData = function(userId) {
        return CreditCardDataService.fetchAllCardsSummary(userId).then(function(cards) {
          var kpi = {
            userId: userId,
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastRefreshed: new Date()
          };
          cards.forEach(function(card) {
            kpi.monthlySpend += card.currentMonthSpend || 0;
            kpi.totalCreditLimit += card.creditLimit || 0;
            kpi.availableCredit += card.availableCredit || 0;
            kpi.outstandingAmount += card.outstandingBalance || 0;
          });
          return kpi;
        });
      };
    }]);
})();