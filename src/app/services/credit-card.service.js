(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['DashboardApiService', '$cacheFactory', function(DashboardApiService, $cacheFactory) {
    var self = this;
    var cache = $cacheFactory('kpiCache');
    self.getKPIs = function() {
      var cached = cache.get('kpis');
      if (cached && (Date.now() - cached.timestamp < 120000)) {
        return Promise.resolve(cached.data);
      }
      return DashboardApiService.fetchKPIs().then(function(data) {
        cache.put('kpis', {data: data, timestamp: Date.now()});
        return data;
      });
    };
  }]);
})();