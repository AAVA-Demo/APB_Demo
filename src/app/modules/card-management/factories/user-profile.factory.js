(function() {
  'use strict';
  angular.module('app.cardManagement').factory('UserProfileFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.getUserProfile = function() {
      var deferred = $q.defer();
      var mockProfile = {
        userId: 'user123',
        userName: 'John Doe',
        cardIds: ['card1', 'card2', 'card3']
      };
      setTimeout(function() {
        deferred.resolve(mockProfile);
      }, 200);
      return deferred.promise;
    };
    return factory;
  }]);
})();