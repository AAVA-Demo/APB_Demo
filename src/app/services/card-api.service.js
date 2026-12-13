(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardApiService', ['$http', '$q', function($http, $q) {
      var self = this;
      var baseUrl = '/api';
      self.fetchCards = function() {
        return $http.get(baseUrl + '/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.fetchCardDetails = function(cardId) {
        return $http.get(baseUrl + '/cards/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.fetchCardSpendAnalysis = function(cardId) {
        return $http.get(baseUrl + '/cards/' + cardId + '/spend-analysis')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();