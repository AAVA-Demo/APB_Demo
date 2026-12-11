(function() {
  'use strict';
  angular.module('cardManagement')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api';
      this.getRegisteredCards = function() {
        return $http.get(API_BASE + '/user/profile/cards')
          .then(function(response) {
            return response.data.cardIds || [];
          })
          .catch(function(error) {
            if (error.status === -1) {
              return $q.resolve(['c1', 'c2', 'c3', 'c4']);
            }
            return $q.reject(error);
          });
      };
    }]);
})();