(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('KPIService', ['DashboardRepository', '$q', function(DashboardRepository, $q) {
      var cachedData = null;
      var cacheTime = null;
      var CACHE_DURATION = 60000;
      
      this.getDashboardKPIs = function() {
        var now = Date.now();
        if (cachedData && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cachedData);
        }
        
        return DashboardRepository.fetchAggregatedData()
          .then(function(response) {
            var data = {
              userId: response.userId,
              monthlySpend: response.monthlySpend || 0,
              totalCreditLimit: response.totalCreditLimit || 0,
              availableCredit: response.availableCredit || 0,
              outstandingAmount: response.outstandingAmount || 0,
              cardCount: response.cardCount || 0,
              lastUpdated: new Date()
            };
            cachedData = data;
            cacheTime = now;
            return data;
          });
      };
    }]);
})();