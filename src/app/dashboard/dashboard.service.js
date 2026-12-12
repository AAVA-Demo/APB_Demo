angular.module('dashboard')
  .service('KPIService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    this.getKPISummary = function(userId) {
      var kpiSummary = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0,
        cards: []
      };
      return CreditCardDataFactory.fetchAllCards(userId).then(function(cards) {
        kpiSummary.cards = cards;
        cards.forEach(function(card) {
          kpiSummary.totalCreditLimit += card.creditLimit || 0;
          kpiSummary.totalAvailableCredit += card.availableCredit || 0;
          kpiSummary.totalOutstanding += card.outstandingAmount || card.currentBalance || 0;
        });
        return CreditCardDataFactory.fetchMonthlySpend(userId).then(function(monthlySpend) {
          kpiSummary.monthlySpend = monthlySpend.amount || 0;
          return kpiSummary;
        });
      });
    };
    this.refreshKPIs = function(userId) {
      return this.getKPISummary(userId);
    };
  }]);