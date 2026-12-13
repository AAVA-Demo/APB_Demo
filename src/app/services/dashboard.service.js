angular.module('creditCardApp')
  .service('DashboardService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    this.getKPIs = function() {
      return CreditCardDataFactory.getAllCards()
        .then(function(cards) {
          var kpi = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date().toISOString()
          };
          cards.forEach(function(card) {
            kpi.monthlySpend += card.currentMonthSpend || 0;
            kpi.totalCreditLimit += card.creditLimit || 0;
            kpi.availableCredit += card.availableCredit || 0;
            kpi.outstandingAmount += card.outstandingAmount || 0;
          });
          return kpi;
        })
        .catch(function(error) {
          console.error('Error calculating KPIs:', error);
          return $q.reject(error);
        });
    };
  }]);