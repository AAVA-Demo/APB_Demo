(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileFactory', ['$http', '$log', '$q', function($http, $log, $q) {
    var mockAssociations = {
      'user123': ['c1', 'c2', 'c3']
    };
    return {
      fetchUserCardAssociations: function(userId) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(mockAssociations[userId] || []);
        }, 100);
        return deferred.promise;
      }
    };
  }]);
})();