(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.getUserCards = function() {
        return $http.get(API_CONFIG.baseUrl + '/user/cards')
          .then(function(response) {
            return response.data.cardIds || [];
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch user cards: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
    }]);
})();