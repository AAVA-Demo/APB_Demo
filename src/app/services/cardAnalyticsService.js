(function() {
  'use strict';
  angular.module('creditCardApp').service('cardAnalyticsService', ['$q', 'transactionProcessingService', function($q, transactionProcessingService) {
    this.calculateUtilization = function(cards) {
      return cards.map(function(card) {
        card.utilizationRate = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
        return card;
      });
    };
    this.getCardAnalytics = function(cardId) {
      var deferred = $q.defer();
      transactionProcessingService.fetchMonthlyData('user123').then(function(data) {
        var analytics = {
          cardId: cardId,
          monthlySpend: data.monthlySpend || 1500,
          averageTransactionAmount: 125,
          transactionCount: 45,
          topSpendingCategory: 'Shopping',
          utilizationTrend: [
            { month: '2024-01', utilizationRate: 20 },
            { month: '2024-02', utilizationRate: 25 },
            { month: '2024-03', utilizationRate: 30 }
          ]
        };
        deferred.resolve(analytics);
      });
      return deferred.promise;
    };
    this.compareCards = function(cardIds) {
      var deferred = $q.defer();
      var comparison = {
        cards: cardIds.map(function(id, idx) {
          return {
            cardId: id,
            cardType: ['Visa', 'Mastercard', 'Amex'][idx],
            creditLimit: [10000, 15000, 20000][idx],
            utilizationRate: [25, 33, 40][idx],
            monthlySpend: [2500, 5000, 8000][idx],
            rewardsEarned: [50, 100, 160][idx]
          };
        })
      };
      deferred.resolve(comparison);
      return deferred.promise;
    };
  }]);
})();