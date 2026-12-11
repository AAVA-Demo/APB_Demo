(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiDataService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const self = this;
      self.fetchKpiData = function() {
        return $http.get(API_ENDPOINTS.dashboard)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching KPI data:', error);
            return $q.reject(error);
          });
      };
      self.getMockKpiData = function() {
        return $q.resolve({
          monthlySpend: 4250.75,
          totalCreditLimit: 50000,
          availableCredit: 38500,
          outstandingAmount: 11500,
          lastUpdated: new Date()
        });
      };
    }]);
})();