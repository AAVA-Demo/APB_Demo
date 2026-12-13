(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('CreditCardDataService', ['$http', '$q', function($http, $q) {
      const service = this;
      const API_BASE = '/api';

      service.fetchAllCards = function() {
        return $http.get(`${API_BASE}/cards`)
          .then(function(response) {
            return response.data || [];
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };

      service.fetchCards = function(ownedCardIds) {
        const params = { cardIds: ownedCardIds.join(',') };
        return $http.get(`${API_BASE}/cards`, { params: params })
          .then(function(response) {
            return response.data || [];
          })
          .catch(function(error) {
            console.error('Error fetching cards by IDs:', error);
            return $q.reject(error);
          });
      };
    }]);
})();