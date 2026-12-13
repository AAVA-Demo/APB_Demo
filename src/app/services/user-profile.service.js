(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      var self = this;
      var baseUrl = '/api';
      self.getUserCardAssociations = function() {
        return $http.get(baseUrl + '/user/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getUserPreferences = function() {
        return $http.get(baseUrl + '/user/preferences')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();