(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DashboardService', ['CreditCardAPIService', 'KPIAggregatorFactory', '$q', function(CreditCardAPIService, KPIAggregatorFactory, $q) {
      this.loadKPIs = function() {
        return CreditCardAPIService.fetchCardData()
          .then(function(cardData) {
            return KPIAggregatorFactory.computeKPIs(cardData);
          });
      };
    }]);