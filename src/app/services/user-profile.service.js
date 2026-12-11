(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      return {
        getUserCards: function() {
          return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile)
            .then(function(response) {
              return response.data.cardIds || [];
            });
        }
      };
    }]);
})();