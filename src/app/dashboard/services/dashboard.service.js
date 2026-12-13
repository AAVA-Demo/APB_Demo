(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardService', ['CreditCardDataFactory', '$q', DashboardService]);

  function DashboardService(CreditCardDataFactory, $q) {
    var self = this;

    self.getKPIData = function(userId) {
      return CreditCardDataFactory.getAllCards({ userId: userId }).$promise
        .then(function(cardSummaries) {
          var kpiData = {
            userId: userId,
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date().toISOString(),
            cardCount: cardSummaries.length
          };
          cardSummaries.forEach(function(card) {
            kpiData.monthlySpend += card.monthlySpend || 0;
            kpiData.totalCreditLimit += card.creditLimit || 0;
            kpiData.availableCredit += card.availableCredit || 0;
            kpiData.outstandingAmount += card.outstandingAmount || 0;
          });
          return kpiData;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    };
  }
})();