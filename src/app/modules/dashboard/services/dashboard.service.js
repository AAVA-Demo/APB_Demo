(function() {
  'use strict';
  angular.module('dashboardKpiModule')
    .service('DashboardService', ['$q', '$cacheFactory', 'CreditCardDataService', 'KpiCalculatorFactory', function($q, $cacheFactory, CreditCardDataService, KpiCalculatorFactory) {
      var self = this;
      var cache = $cacheFactory('dashboardCache');
      var CACHE_KEY = 'kpiData';
      var CACHE_TTL = 30000;
      self.getKpiData = function() {
        var deferred = $q.defer();
        var cachedData = cache.get(CACHE_KEY);
        var now = new Date().getTime();
        if (cachedData && (now - cachedData.timestamp < CACHE_TTL)) {
          deferred.resolve(cachedData.data);
          return deferred.promise;
        }
        $q.all([
          CreditCardDataService.getAllCards(),
          CreditCardDataService.getMonthlyTransactions()
        ])
        .then(function(results) {
          var cards = results[0];
          var transactions = results[1];
          var kpiData = KpiCalculatorFactory.calculateKpis(cards, transactions);
          cache.put(CACHE_KEY, {
            data: kpiData,
            timestamp: now
          });
          deferred.resolve(kpiData);
        })
        .catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();