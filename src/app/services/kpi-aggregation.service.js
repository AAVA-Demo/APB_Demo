angular.module('creditCardApp').service('KPIAggregationService', [function() {
  var service = this;
  service.aggregateKPIs = function(cards) {
    if (!cards || cards.length === 0) {
      return {
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0,
        totalMonthlySpend: 0,
        numberOfCards: 0,
        averageUtilization: 0
      };
    }
    var kpis = cards.reduce(function(acc, card) {
      acc.totalCreditLimit += card.totalCreditLimit || 0;
      acc.totalAvailableCredit += card.availableCredit || 0;
      acc.totalOutstanding += card.outstandingAmount || 0;
      acc.totalMonthlySpend += card.monthlySpend || 0;
      return acc;
    }, {
      totalCreditLimit: 0,
      totalAvailableCredit: 0,
      totalOutstanding: 0,
      totalMonthlySpend: 0
    });
    kpis.numberOfCards = cards.length;
    kpis.averageUtilization = kpis.totalCreditLimit > 0 ? ((kpis.totalOutstanding / kpis.totalCreditLimit) * 100).toFixed(2) : 0;
    return kpis;
  };
}]);