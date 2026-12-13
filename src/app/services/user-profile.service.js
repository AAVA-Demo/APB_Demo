(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('userProfileService', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile, {userId: '@userId'}, {
        get: {method: 'GET', isArray: false}
      });
    }]);
})();