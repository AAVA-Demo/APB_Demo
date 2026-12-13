(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', 'AuthService', UserProfileService]);

  function UserProfileService($http, $q, API_CONFIG, AuthService) {
    var self = this;

    self.getUserCardAssociations = function(userId) {
      var token = AuthService.getToken();
      return $http.get(API_CONFIG.baseUrl + '/api/users/' + userId + '/cards', {
        headers: { 'Authorization': 'Bearer ' + token },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        return response.data.cardIds || [];
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }
})();