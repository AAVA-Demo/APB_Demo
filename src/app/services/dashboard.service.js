(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var apiBase = '/api/dashboard';
      this.getKPIs = function() {
        var mockData = {
          userId: AuthService.getUserId(),
          monthlySpend: 4567.89,
          totalCreditLimit: 50000,
          availableCredit: 38432.11,
          outstandingAmount: 11567.89,
          cardCount: 5,
          lastUpdated: new Date()
        };
        return $q.resolve(mockData);
      };
      this.refreshKPIs = function() {
        return this.getKPIs();
      };
    }]);
})();