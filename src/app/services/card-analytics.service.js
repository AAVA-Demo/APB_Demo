(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAnalyticsService', CardAnalyticsService);
  CardAnalyticsService.$inject = [];
  function CardAnalyticsService() {
    this.calculateCardMetrics = function(card) {
      var limitUtilization = card.totalCreditLimit > 0 ? (card.outstandingBalance / card.totalCreditLimit) * 100 : 0;
      return {
        cardId: card.cardId,
        monthlySpend: card.currentMonthSpend || 0,
        limitUtilization: Math.round(limitUtilization * 100) / 100,
        transactionCount: 0,
        averageTransactionAmount: 0
      };
    };
  }
})();