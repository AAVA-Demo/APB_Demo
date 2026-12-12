(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardAnalyticsService', ['cardRepositoryService', '$q', function(cardRepositoryService, $q) {
      this.getCardAnalytics = function(cardId) {
        return cardRepositoryService.getCardSpending(cardId)
          .then(function(spendingData) {
            return {
              cardId: cardId,
              monthlySpend: spendingData.monthlySpend || 0,
              totalTransactions: spendingData.totalTransactions || 0,
              categoryBreakdown: spendingData.categoryBreakdown || [],
              lastTransactionDate: spendingData.lastTransactionDate || null
            };
          });
      };
    }]);
})();