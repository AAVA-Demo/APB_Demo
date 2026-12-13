(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/cards';
      this.getUserCards = function(userId) {
        return $http.get(API_BASE, { params: { userId: userId } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching user cards:', error);
            return $q.reject(error);
          });
      };
      this.getCardSpendAnalysis = function(cardId) {
        return $http.get(API_BASE + '/' + cardId + '/analysis')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card spend analysis:', error);
            return $q.reject(error);
          });
      };
      this.getCardDetails = function(cardId) {
        return $http.get(API_BASE + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return $q.reject(error);
          });
      };
    }]);
  CardService.$inject = ['$http', '$q'];
})();