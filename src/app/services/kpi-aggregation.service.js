(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiAggregationService', ['CreditCardDataFactory', '$q', KpiAggregationService]);
  function KpiAggregationService(CreditCardDataFactory, $q) {
    var service = {
      getKPIs: getKPIs
    };
    return service;
    function getKPIs() {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards()
        .then(function(cards) {
          var kpis = aggregateMetrics(cards);
          deferred.resolve(kpis);
        })
        .catch(function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    }
    function aggregateMetrics(cards) {
      var totalCreditLimit = 0;
      var availableCredit = 0;
      var outstandingAmount = 0;
      var monthlySpend = 0;
      cards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        availableCredit += card.availableCredit || 0;
        outstandingAmount += card.outstandingBalance || 0;
        monthlySpend += card.currentMonthSpend || 0;
      });
      var utilizationPercentage = totalCreditLimit > 0 ? ((outstandingAmount / totalCreditLimit) * 100).toFixed(2) : 0;
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: outstandingAmount,
        utilizationPercentage: parseFloat(utilizationPercentage),
        lastUpdated: new Date()
      };
    }
  }
})();