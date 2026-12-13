(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'AuthService', 'API_CONFIG', function($http, $q, AuthService, API_CONFIG) {
      
      this.getUserProfile = function() {
        const userContext = AuthService.getUserContext();
        return $q.resolve({
          userId: userContext.userId,
          name: userContext.name,
          email: userContext.email || 'demo@creditcard.com',
          cardCount: 3
        });
      };
      
      this.getUserCards = function() {
        const token = AuthService.getAuthToken();
        const user = AuthService.getUserContext();
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards,
          params: { userId: user.userId },
          headers: { 'Authorization': 'Bearer ' + token },
          timeout: 5000
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();