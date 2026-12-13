(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('TransactionDataService', ['$http', '$q', function($http, $q) {
      const service = this;
      const API_BASE = '/api';

      service.fetchMonthlySpend = function() {
        return $http.get(`${API_BASE}/transactions/monthly-spend`)
          .then(function(response) {
            return response.data || { currentMonth: 0, previousMonth: 0 };
          })
          .catch(function(error) {
            console.error('Error fetching monthly spend:', error);
            return { currentMonth: 0, previousMonth: 0 };
          });
      };

      service.fetchTransactions = function(dateRange) {
        const params = {};
        if (dateRange && dateRange.from) params.from = dateRange.from;
        if (dateRange && dateRange.to) params.to = dateRange.to;
        return $http.get(`${API_BASE}/transactions`, { params: params })
          .then(function(response) {
            return response.data || [];
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      };

      service.getCardSpend = function(cardId) {
        return $http.get(`${API_BASE}/transactions/spend?cardId=${cardId}`)
          .then(function(response) {
            return response.data || { cardId: cardId, monthlySpend: 0, spendTrend: [] };
          })
          .catch(function(error) {
            console.error('Error fetching card spend:', error);
            return { cardId: cardId, monthlySpend: 0, spendTrend: [] };
          });
      };
    }]);
})();