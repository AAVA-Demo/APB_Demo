(function() {
  'use strict';
  angular.module('cards.module')
    .service('cardManagementService', ['cardDataService', 'userProfileFactory', 'creditCardDataService', '$q', function(cardDataService, userProfileFactory, creditCardDataService, $q) {
      const self = this;
      self.getAllCards = (userId) => {
        return userProfileFactory.getUserCards(userId).then(cardIds => {
          return creditCardDataService.fetchAllCardData(userId).then(cards => {
            const totalCreditLimit = cards.reduce((sum, c) => sum + c.creditLimit, 0);
            const totalAvailableCredit = cards.reduce((sum, c) => sum + c.availableCredit, 0);
            const totalOutstanding = cards.reduce((sum, c) => sum + c.outstandingAmount, 0);
            return {
              userId: userId,
              cards: cards,
              totalCreditLimit: totalCreditLimit,
              totalAvailableCredit: totalAvailableCredit,
              totalOutstanding: totalOutstanding,
              activeCardCount: cards.filter(c => c.status === 'Active').length
            };
          });
        });
      };
      self.getCardDetails = (cardId) => {
        return creditCardDataService.fetchCardDetails(cardId);
      };
    }]);
})();