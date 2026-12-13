(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('KpiService', ['$q', 'ApiService', function($q, ApiService) {
      var cache = null;
      var cacheTTL = 300000;
      var cacheTimestamp = null;
      
      function getKpiData() {
        if (cache && cacheTimestamp && (Date.now() - cacheTimestamp < cacheTTL)) {
          return $q.resolve(cache);
        }
        
        var promises = {
          cardSummary: ApiService.get('/api/cards/summary'),
          transactionSummary: ApiService.get('/api/transactions/summary')
        };
        
        return $q.all(promises)
          .then(function(results) {
            var cardData = results.cardSummary.data;
            var transactionData = results.transactionSummary.data;
            
            var kpiData = {
              monthlySpend: transactionData.monthlySpend,
              totalCreditLimit: cardData.totalCreditLimit,
              availableCredit: cardData.totalCreditLimit - transactionData.outstandingAmount,
              outstandingAmount: transactionData.outstandingAmount,
              lastUpdated: new Date()
            };
            
            cache = kpiData;
            cacheTimestamp = Date.now();
            return kpiData;
          });
      }
      
      return {
        getKpiData: getKpiData
      };
    }]);
})();