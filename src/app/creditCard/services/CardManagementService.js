(function() {
  'use strict';
  angular.module('creditCardModule').service('CardManagementService', ['CreditCardDataFactory', 'UserProfileFactory', 'TransactionFactory', '$q', function(CreditCardDataFactory, UserProfileFactory, TransactionFactory, $q) {
    this.getCardPortfolio = function() {
      return UserProfileFactory.getUserProfile().$promise.then(function(profile) {
        const ownedCardIds = profile.ownedCardIds || [];
        if (ownedCardIds.length === 0) {
          return [];
        }
        const cardsPromise = CreditCardDataFactory.getCards({ids: ownedCardIds.join(',')}).$promise;
        const spendingPromise = TransactionFactory.getCardSpending({cardIds: ownedCardIds.join(',')}).$promise;
        return $q.all([cardsPromise, spendingPromise]).then(function(results) {
          const cards = results[0];
          const spendingSummaries = results[1];
          const spendingMap = {};
          spendingSummaries.forEach(function(summary) {
            spendingMap[summary.cardId] = summary;
          });
          return cards.map(function(card) {
            const spending = spendingMap[card.cardId] || {};
            return angular.extend({}, card, {
              monthlySpend: spending.monthlySpend || 0,
              totalTransactions: spending.totalTransactions || 0,
              lastTransactionDate: spending.lastTransactionDate,
              categoryBreakdown: spending.categoryBreakdown || []
            });
          });
        });
      });
    };
    this.getCardDetail = function(cardId) {
      const cardPromise = CreditCardDataFactory.getCard({id: cardId}).$promise;
      const spendingPromise = TransactionFactory.getCardSpending({cardIds: cardId}).$promise;
      return $q.all([cardPromise, spendingPromise]).then(function(results) {
        const card = results[0];
        const spending = results[1][0] || {};
        return angular.extend({}, card, {
          monthlySpend: spending.monthlySpend || 0,
          totalTransactions: spending.totalTransactions || 0,
          lastTransactionDate: spending.lastTransactionDate,
          categoryBreakdown: spending.categoryBreakdown || []
        });
      });
    };
  }]);
})();