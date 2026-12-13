(function() {
  'use strict';
  angular.module('creditCardModule').service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var self = this;
    self.getUserProfile = function() {
      return $http({
        method: 'GET',
        url: '/api/user/profile',
        headers: AuthService.getAuthHeaders()
      }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        if (error.status === -1 || error.status === 404) {
          return {
            userId: 'U001',
            userName: 'John Doe',
            email: 'john.doe@example.com',
            cardIds: ['C001', 'C002', 'C003', 'C004', 'C005']
          };
        }
        return $q.reject(error);
      });
    };
  }]);
})();