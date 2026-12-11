angular.module('app.dashboard').factory('DataAggregationFactory', [function() {
  return {
    aggregateKPIs: (cardDataArray) => {
      if (!cardDataArray || cardDataArray.length === 0) {
        return { monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0, lastUpdated: new Date() };
      }
      const aggregated = cardDataArray.reduce((acc, card) => {
        acc.monthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.availableCredit += card.availableCredit || 0;
        acc.outstandingAmount += card.outstandingAmount || 0;
        return acc;
      }, { monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0 });
      aggregated.lastUpdated = new Date();
      return aggregated;
    }
  };
}]);