(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      this.getKPIs = function() {
        return $http.get(API_BASE + '/kpis')
          .then(response => {
            const data = response.data || {
              monthlySpend: 12450.75,
              totalCreditLimit: 50000,
              availableCredit: 32549.25,
              outstandingAmount: 17450.75,
              utilizationRate: 34.9
            };
            return data;
          })
          .catch(error => {
            console.error('Error fetching KPIs:', error);
            return {
              monthlySpend: 12450.75,
              totalCreditLimit: 50000,
              availableCredit: 32549.25,
              outstandingAmount: 17450.75,
              utilizationRate: 34.9
            };
          });
      };
    }]);
})();