(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileFactory', ['$http', '$q', function($http, $q) {
    return {
      getUserProfile: function(userId) {
        return $q.resolve({ userId: userId, userName: 'John Doe', email: 'john.doe@example.com', cardIds: ['card1', 'card2', 'card3'] });
      }
    };
  }]);
})();