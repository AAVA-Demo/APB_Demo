(function() {
  'use strict';
  angular.module('kpiDashboardModule')
    .service('DashboardAPIService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      this.getKPIs = function(userId) {
        var mockData = {
          userId: userId,
          monthlySpend: 45678.90,
          totalCreditLimit: 150000,
          availableCredit: 98321.10,
          outstandingAmount: 51678.90,
          lastRefreshed: new Date()
        };
        return $q.resolve(mockData);
      };
      this.refreshKPIs = function(userId) {
        return this.getKPIs(userId);
      };
    }]);
})();