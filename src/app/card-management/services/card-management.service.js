(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardManagementService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const self = this;
      let cardsCache = null;
      let cacheTime = null;
      const CACHE_DURATION = 60000;
      self.getUserCards = function() {
        const now = Date.now();
        if (cardsCache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cardsCache);
        }
        const token = AuthService.getAuthToken();
        const userId = 'user123';
        const config = {
          headers: {
            'Authorization': 'Bearer ' + token
          },
          timeout: API_CONFIG.timeout
        };
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userCards + '/' + userId, config)
          .then(function(response) {
            cardsCache = response.data;
            cacheTime = now;
            return cardsCache;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardDetails = function(cardId) {
        const token = AuthService.getAuthToken();
        const url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardDetails.replace('{cardId}', cardId);
        const config = {
          headers: {
            'Authorization': 'Bearer ' + token
          },
          timeout: API_CONFIG.timeout
        };
        return $http.get(url, config)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.clearCache = function() {
        cardsCache = null;
        cacheTime = null;
      };
    }]);
})();