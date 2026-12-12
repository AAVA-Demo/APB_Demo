(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('kpiService', ['cardDataService', 'transactionProcessingService', '$q', function(cardDataService, transactionProcessingService, $q) {
      this.getKPIMetrics = function() {
        return $q.all({
          cardSummaries: cardDataService.getAllCardSummaries(),
          monthlySpend: transactionProcessingService.getMonthlySpend()
        }).then(function(results) {
          const cards = results.cardSummaries;
          const monthlySpend = results.monthlySpend;
          const totalCreditLimit = cards.reduce(function(sum, card) { return sum + (card.creditLimit || 0); }, 0);
          const availableCredit = cards.reduce(function(sum, card) { return sum + (card.availableCredit || 0); }, 0);
          const outstandingAmount = cards.reduce(function(sum, card) { return sum + (card.outstandingBalance || 0); }, 0);
          const creditUtilization = totalCreditLimit > 0 ? ((totalCreditLimit - availableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            creditUtilization: creditUtilization,
            lastUpdated: new Date()
          };
        }).catch(function(error) {
          console.error('Error aggregating KPI metrics:', error);
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            creditUtilization: 0,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();