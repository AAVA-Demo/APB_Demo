(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DashboardService', ['CreditCardDataService', 'KPICalculatorFactory', '$q', function(CreditCardDataService, KPICalculatorFactory, $q) {
      var self = this;
      self.loadDashboardData = function() {
        var deferred = $q.defer();
        CreditCardDataService.fetchAllCards()
          .then(function(cards) {
            var kpis = KPICalculatorFactory.calculateKPIs(cards);
            deferred.resolve(kpis);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();