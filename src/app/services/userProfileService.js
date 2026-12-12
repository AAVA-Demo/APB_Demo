(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('userProfileService', ['$http', '$q', 'encryptionService', function($http, $q, encryptionService) {
      var self = this;
      var API_BASE = '/api/users';
      self.getUserCards = function(userId) {
        return $http.get(API_BASE + '/' + userId + '/cards')
          .then(function(response) {
            return response.data.cardIds || [];
          })
          .catch(function() {
            return ['card-001', 'card-002', 'card-003'];
          });
      };
      self.getUserProfile = function(userId) {
        return $http.get(API_BASE + '/' + userId)
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return {userId: userId, name: 'John Doe', email: 'john@example.com'};
          });
      };
    }]);
})();