(function() {
  'use strict';
  angular.module('cardManagement')
    .service('PortfolioService', ['CardService', '$q', function(CardService, $q) {
      this.getPortfolioOverview = function() {
        return CardService.getAllCards()
          .then(function(cards) {
            const totalCards = cards.length;
            const totalCreditLimit = cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0);
            const totalAvailableCredit = cards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0);
            const totalOutstanding = cards.reduce(function(sum, c) { return sum + c.outstandingAmount; }, 0);
            const activeCards = cards.filter(function(c) { return c.status === 'Active'; }).length;
            const inactiveCards = totalCards - activeCards;
            return {
              totalCards: totalCards,
              totalCreditLimit: totalCreditLimit,
              totalAvailableCredit: totalAvailableCredit,
              totalOutstanding: totalOutstanding,
              activeCards: activeCards,
              inactiveCards: inactiveCards
            };
          });
      };
    }]);
})();