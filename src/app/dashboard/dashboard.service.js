(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['ApiService', 'KPIAggregatorFactory', '$q', function(ApiService, KPIAggregatorFactory, $q) {
      this.getKPIData = function() {
        var deferred = $q.defer();
        ApiService.fetchAllCreditCards()
          .then(function(response) {
            var cardData = response.data;
            var kpiData = KPIAggregatorFactory.aggregateKPIs(cardData);
            deferred.resolve(kpiData);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();