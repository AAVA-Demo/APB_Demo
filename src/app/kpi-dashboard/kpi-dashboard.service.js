(function() {
  'use strict';
  angular.module('kpiDashboard.module').service('KPIDashboardService', ['KPIAggregationService', 'CreditCardDataFactory', '$q', function(KPIAggregationService, CreditCardDataFactory, $q) {
    var self = this;
    self.getKPIDashboard = function(userId) {
      return CreditCardDataFactory.getAllCards(userId).then(function(cards) {
        return KPIAggregationService.aggregateKPIs(cards);
      });
    };
  }]);
})();