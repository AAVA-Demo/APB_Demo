angular.module('app.cardManagement').factory('MetricsCalculatorFactory', [function() {
  return {
    calculateMetrics: (cardData) => {
      if (!cardData) return null;
      const utilizationRate = cardData.creditLimit > 0 ? ((cardData.outstandingAmount / cardData.creditLimit) * 100).toFixed(2) : 0;
      return {
        cardId: cardData.cardId,
        utilizationRate: parseFloat(utilizationRate),
        totalSpend: cardData.monthlySpend || 0,
        avgMonthlySpend: cardData.monthlySpend || 0,
        lastTransactionDate: new Date()
      };
    }
  };
}]);