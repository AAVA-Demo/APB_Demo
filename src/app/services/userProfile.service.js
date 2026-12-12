(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
      const self = this;
      self.getUserCardAssociations = function() {
        return $http.get(API_ENDPOINTS.userCards, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data.cardIds;
        }).catch(function() {
          return ['C001', 'C002', 'C003'];
        });
      };
    }]);
})();