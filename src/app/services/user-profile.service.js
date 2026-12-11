(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      self.getUserCardMapping = function(userId) {
        var mockMapping = {
          userId: userId,
          cardIds: ['card1', 'card2', 'card3'],
          defaultCardId: 'card1',
          totalCards: 3
        };
        return $q.resolve(mockMapping);
      };
    }]);
})();