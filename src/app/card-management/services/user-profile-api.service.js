(function() {
  'use strict';
  angular.module('creditCard.management').factory('UserProfileApiService', UserProfileApiService);
  UserProfileApiService.$inject = ['$http', '$q'];
  function UserProfileApiService($http, $q) {
    return {
      getUserProfile: getUserProfile
    };
    function getUserProfile(userId) {
      const mockProfile = {
        userId: userId,
        cardIds: ['card001', 'card002', 'card003']
      };
      return $q.resolve(mockProfile);
    }
  }
})();