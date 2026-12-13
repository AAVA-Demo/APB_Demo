(function() {
  'use strict';
  angular.module('dashboard.module').service('DashboardService', ['CreditCardDataFactory', 'KPICalculationService', '$q', function(CreditCardDataFactory, KPICalculationService, $q) {
    var self = this;
    self.getDashboardKPIs = function(userId) {
      return CreditCardDataFactory.getAllCards(userId).then(function(cards) {
        return KPICalculationService.calculateKPIs(cards);
      });
    };
  }]);
})();