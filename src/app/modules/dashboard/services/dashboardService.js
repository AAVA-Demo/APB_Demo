(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('dashboardService', ['creditCardDataService', 'kpiCalculationFactory', '$q', function(creditCardDataService, kpiCalculationFactory, $q) {
      const self = this;
      self.getKPIs = (userId) => {
        return creditCardDataService.fetchAllCardData(userId).then(cardData => {
          return kpiCalculationFactory.calculateKPIs(cardData);
        });
      };
    }]);
})();