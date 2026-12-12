(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('dashboardService', ['$http', '$q', 'authService', function($http, $q, authService) {
      const API_BASE = '/api';
      this.fetchCardData = function() {
        return $http.get(API_BASE + '/cards').then(function(response) {
          return response.data;
        });
      };
      this.fetchMonthlySpend = function() {
        const currentMonth = new Date().toISOString().slice(0, 7);
        return $http.get(API_BASE + '/transactions', {
          params: { month: 'current' }
        }).then(function(response) {
          return response.data.reduce(function(sum, txn) {
            return sum + txn.amount;
          }, 0);
        });
      };
      this.fetchAllData = function() {
        return $q.all({
          cards: this.fetchCardData(),
          monthlySpend: this.fetchMonthlySpend()
        });
      };
    }]);
})();