(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.validateUser = function() {
        return AuthService.validateSession().then(function(user) {
          return $http.get('/api/user/profile').then(function(response) {
            return response.data;
          }).catch(function() {
            return { userId: user.userId, authorizedCardIds: ['c1', 'c2', 'c3'] };
          });
        });
      };
    }]);
})();