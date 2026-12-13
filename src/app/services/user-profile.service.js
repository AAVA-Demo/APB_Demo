(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getUserCards = function() {
        return $http.get(API_CONFIG.baseUrl + '/user/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching user cards:', error);
            return $q.reject(error);
          });
      };
    }]);
})();