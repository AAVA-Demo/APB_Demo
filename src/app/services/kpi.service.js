(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('kpiCache');
      var CACHE_KEY = 'dashboardKPIs';
      
      this.getDashboardKPIs = function() {
        var cached = cache.get(CACHE_KEY);
        if (cached) {
          return $q.resolve(cached);
        }
        return this.fetchKPIs().then(function(data) {
          cache.put(CACHE_KEY, data);
          return data;
        });
      };
      
      this.fetchKPIs = function() {
        return $q.resolve({
          monthlySpend: 12450.75,
          totalCreditLimit: 50000,
          availableCredit: 32549.25,
          outstandingAmount: 17450.75,
          lastUpdated: new Date()
        });
      };
      
      this.invalidateCache = function() {
        cache.remove(CACHE_KEY);
      };
    }]);