(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards;
      return {
        getAllCards: function() {
          return $http.get(baseUrl)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching cards:', error);
              return $q.reject(error);
            });
        },
        fetchAllCards: function(page, limit) {
          page = page || 1;
          limit = limit || 20;
          return $http.get(baseUrl, {
            params: { page: page, limit: limit }
          })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching paginated cards:', error);
              return $q.reject(error);
            });
        },
        getCardById: function(cardId) {
          return $http.get(baseUrl + '/' + cardId)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching card details:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();