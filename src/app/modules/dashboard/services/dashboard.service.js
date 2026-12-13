(function() {
  'use strict';
  angular.module('creditCard.dashboard').service('DashboardService', ['$q', 'CreditCardDataFactory', 'KpiCalculatorService', function($q, CreditCardDataFactory, KpiCalculatorService) {
    var self = this;
    self.loadKpiData = function(userId) {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards(userId)
        .then(function(cards) {
          var kpiData = KpiCalculatorService.calculateKpis(cards);
          deferred.resolve(kpiData);
        })
        .catch(function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();