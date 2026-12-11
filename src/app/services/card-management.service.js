(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CreditCardDataFactory', 'TransactionFactory', 'UserProfileService', '$q', function(CreditCardDataFactory, TransactionFactory, UserProfileService, $q) {
      var self = this;
      self.getUserCards = function() {
        return CreditCardDataFactory.fetchAllCards();
      };
      self.getCardDetails = function(cardId) {
        return CreditCardDataFactory.fetchAllCards().then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; });
        });
      };
      self.getCardSpendAnalysis = function(cardId) {
        return TransactionFactory.getCardSpend(cardId);
      };
    }]);
})();