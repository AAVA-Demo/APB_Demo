(function() {
  'use strict';
  angular.module('dashboardModule').service('DashboardService', ['$http', '$q', 'KPICalculationFactory', 'API_CONFIG', function($http, $q, KPICalculationFactory, API_CONFIG) {
    var cache = null;
    var cacheTime = null;
    var CACHE_TTL = 30000;
    this.getKPIData = function() {
      if (cache && cacheTime && (Date.now() - cacheTime < CACHE_TTL)) {
        return $q.resolve(cache);
      }
      var cardPromise = $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.CARDS_SUMMARY, { timeout: API_CONFIG.TIMEOUT }).catch(function() {
        return { data: { cards: [], totalCreditLimit: 0, totalAvailableCredit: 0 } };
      });
      var transactionPromise = $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TRANSACTIONS_SUMMARY, { timeout: API_CONFIG.TIMEOUT }).catch(function() {
        return { data: { currentMonthSpend: 0, totalOutstanding: 0 } };
      });
      return $q.all([cardPromise, transactionPromise]).then(function(results) {
        var cardSummary = results[0].data;
        var transactionSummary = results[1].data;
        var kpiData = KPICalculationFactory.computeKPIs(cardSummary, transactionSummary);
        cache = kpiData;
        cacheTime = Date.now();
        return kpiData;
      });
    };
  }]);
})();