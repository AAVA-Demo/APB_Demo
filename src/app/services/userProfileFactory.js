(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('userProfileFactory', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api/users';
      return {
        getRegisteredCards: function(userId) {
          return $http.get(`${BASE_URL}/${userId}/cards`)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching registered cards:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();