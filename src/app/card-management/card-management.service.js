(function() {
  'use strict';
  angular.module('app.cardManagement').service('CardManagementService', ['CreditCardFactory', 'TrendAnalyticsService', '$q', function(CreditCardFactory, TrendAnalyticsService, $q) {
    this.getCardsWithTrends = function() {
      return $q.all({
        cards: CreditCardFactory.getAllCards(),
        transactions: CreditCardFactory.getAllTransactions()
      }).then(result => {
        const trends = TrendAnalyticsService.calculateTrends(result.cards, result.transactions);
        result.cards.forEach(card => {
          card.trends = trends.filter(t => t.cardId === card.cardId);
        });
        return { cards: result.cards, trends: trends, transactions: result.transactions };
      });
    };
    this.compareCards = function(cards, trends) {
      return TrendAnalyticsService.calculateCardComparison(cards, trends);
    };
    this.getCardTransactions = function(cardId) {
      return CreditCardFactory.getTransactionHistory(cardId);
    };
  }]);
})();