(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardManagementService', ['cardDataFactory', '$q', function(cardDataFactory, $q) {
      this.getUserCards = function() {
        const deferred = $q.defer();
        cardDataFactory.fetchCards().then(function(cards) {
          const portfolio = {
            userId: 'USER001',
            cards: cards,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          };
          cards.forEach(card => {
            portfolio.totalCreditLimit += card.creditLimit || 0;
            portfolio.totalAvailableCredit += card.availableCredit || 0;
            portfolio.totalOutstanding += card.outstandingAmount || 0;
          });
          deferred.resolve({ cards: cards, portfolio: portfolio });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();