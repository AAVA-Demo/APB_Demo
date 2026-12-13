(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('KPIAggregationService', ['$http', '$q', 'AuthService', 'API_CONFIG', function($http, $q, AuthService, API_CONFIG) {
      
      this.getAggregatedKPIs = function() {
        const token = AuthService.getAuthToken();
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.dashboard,
          headers: { 'Authorization': 'Bearer ' + token },
          timeout: 2000,
          cache: false
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return getMockKPIData();
        });
      };
      
      function getMockKPIData() {
        return $q.resolve({
          monthlySpend: 4250.75,
          totalCreditLimit: 50000,
          availableCredit: 38500,
          outstandingAmount: 11500,
          cardCount: 3,
          lastUpdated: new Date()
        });
      }
      
      this.calculateTrends = function(currentKPI, previousKPI) {
        const trends = {};
        const keys = ['monthlySpend', 'availableCredit', 'outstandingAmount'];
        keys.forEach(function(key) {
          const current = currentKPI[key] || 0;
          const previous = previousKPI[key] || current;
          const change = current - previous;
          const percentage = previous !== 0 ? (change / previous) * 100 : 0;
          trends[key] = {
            direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
            percentage: Math.abs(percentage).toFixed(1)
          };
        });
        return trends;
      };
    }]);
})();