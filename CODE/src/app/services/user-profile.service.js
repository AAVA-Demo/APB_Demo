(function() {
  'use strict';
  angular.module('creditCardApp').service('UserProfileService', ['$http', function($http) {
    var self = this;
    self.getUserCards = function() {
      return $http.get('/api/user/cards').then(function(response) {
        return response.data;
      });
    };
  }]);
})();