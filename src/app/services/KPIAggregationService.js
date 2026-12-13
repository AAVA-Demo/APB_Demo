(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$http', '$q', function($http, $q) {
      var cache = null;
      var cacheTime = null;
      var CACHE_DURATION = 300000;
      this.getKPIs = function() {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        var cardSummaryPromise = $http.get('/api/cards/summary');
        var monthlySpendPromise = $http.get('/api/transactions/monthly-spend');
        return $q.all([cardSummaryPromise, monthlySpendPromise])
          .then(function(responses) {
            var cardSummary = responses[0].data;
            var monthlySpend = responses[1].data;
            var kpis = {
              monthlySpend: monthlySpend.currentMonthSpend || 0,
              totalCreditLimit: cardSummary.totalCreditLimit || 0,
              availableCredit: cardSummary.totalAvailableCredit || 0,
              outstandingAmount: cardSummary.totalOutstanding || 0
            };
            cache = kpis;
            cacheTime = Date.now();
            return kpis;
          })
          .catch(function(error) {
            console.error('Error fetching KPIs:', error);
            return $q.reject(error);
          });
      };
    }]);
})();