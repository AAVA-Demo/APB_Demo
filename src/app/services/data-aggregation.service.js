(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', ['$http', '$q', 'KpiCalculatorFactory', function($http, $q, KpiCalculatorFactory) {
      var self = this;
      var mockData = {
        cards: [
          { cardId: 'C001', cardNumber: '**** **** **** 1234', creditLimit: 10000, outstanding: 2500, monthlySpend: 1800 },
          { cardId: 'C002', cardNumber: '**** **** **** 5678', creditLimit: 15000, outstanding: 4200, monthlySpend: 2300 },
          { cardId: 'C003', cardNumber: '**** **** **** 9012', creditLimit: 8000, outstanding: 1500, monthlySpend: 980 }
        ]
      };
      self.fetchDashboardKpis = function() {
        return $q(function(resolve) {
          setTimeout(function() {
            var kpis = KpiCalculatorFactory.computeAggregates(mockData.cards);
            kpis.lastUpdated = new Date();
            resolve(kpis);
          }, 300);
        });
      };
    }]);
})();