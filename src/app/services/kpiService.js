(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPIService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getKPIs = function(userId) {
        var mockData = {
          userId: userId,
          monthlySpend: 42350.75,
          totalCreditLimit: 150000,
          availableCredit: 102649.25,
          outstandingAmount: 47350.75,
          lastUpdated: new Date()
        };
        return $q.resolve(mockData);
      };
    }]);
})();