(function() {
  'use strict';
  angular.module('cardManagement.module').service('CardManagementService', ['UserProfileFactory', 'CreditCardDataFactory', '$q', function(UserProfileFactory, CreditCardDataFactory, $q) {
    var self = this;
    self.getUserCards = function(userId) {
      return UserProfileFactory.getUserProfile(userId).then(function(profile) {
        return CreditCardDataFactory.getCardDetails(profile.cardIds);
      });
    };
    self.compareCards = function(cardIds) {
      return CreditCardDataFactory.getCardDetails(cardIds).then(function(cards) {
        var totalCreditLimit = 0, totalAvailableCredit = 0, totalOutstanding = 0;
        angular.forEach(cards, function(card) {
          totalCreditLimit += card.creditLimit;
          totalAvailableCredit += card.availableCredit;
          totalOutstanding += card.outstandingAmount;
        });
        return { cards: cards, comparisonMetrics: { totalCreditLimit: totalCreditLimit, totalAvailableCredit: totalAvailableCredit, totalOutstanding: totalOutstanding } };
      });
    };
  }]);
})();