(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('DashboardService', ['CreditCardDataService', 'KPICalculationFactory', '$q', function(CreditCardDataService, KPICalculationFactory, $q) {
      var self = this;
      self.loadDashboardData = function(userId) {
        var deferred = $q.defer();
        CreditCardDataService.fetchAllCards(userId).then(function(cards) {
          var kpis = KPICalculationFactory.calculateKPIs(cards);
          deferred.resolve({ kpis: kpis, cards: cards });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();