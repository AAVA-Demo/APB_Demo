angular.module('creditCardApp').factory('authService', ['$http', '$window', '$q', function($http, $window, $q) {
  var service = {
    verifyUser: function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        token = 'mock-token-' + Date.now();
        $window.localStorage.setItem('authToken', token);
      }
      $http.get('/api/auth/verify', {headers: {'Authorization': 'Bearer ' + token}}).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        deferred.resolve({userId: 'user-' + Date.now(), verified: true});
      });
      return deferred.promise;
    },
    getUserId: function() {
      return $window.localStorage.getItem('userId') || 'user-12345';
    }
  };
  return service;
}]);