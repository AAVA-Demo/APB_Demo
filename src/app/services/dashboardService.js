(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      this.getDashboardOverview = function(userId) {
        return CreditCardDataService.getAllCards(userId).then(function(cards) {
          const overview = {
            totalMonthlySpend: cards.reduce((sum, c) => sum + c.currentMonthSpend, 0),
            totalCreditLimit: cards.reduce((sum, c) => sum + c.creditLimit, 0),
            totalAvailableCredit: cards.reduce((sum, c) => sum + c.availableCredit, 0),
            totalOutstanding: cards.reduce((sum, c) => sum + c.outstandingAmount, 0),
            cards: cards,
            lastUpdated: new Date().toISOString()
          };
          return overview;
        });
      };
    }]);
})();