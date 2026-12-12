(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('UserProfileService', ['CardApiFactory', '$http', function(CardApiFactory, $http) {
      var self = this;
      self.getUserProfile = function() {
        return {
          userId: 'user-001',
          userName: 'John Doe',
          email: 'john.doe@example.com',
          cardIds: ['card-001', 'card-002', 'card-003']
        };
      };
    }]);
})();