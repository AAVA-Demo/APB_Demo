(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('CreditCardDataFactory', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('kpiCache', { capacity: 10 });
      return {
        cacheKPIs: function(kpiData) {
          cache.put('kpis', kpiData);
        },
        getCachedKPIs: function() {
          return cache.get('kpis');
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();