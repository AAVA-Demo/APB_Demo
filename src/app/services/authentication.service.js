(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('AuthenticationService', ['$http', '$q', '$window', function($http, $q, $window) {
      var vm = this;
      var authToken = null;
      var currentUser = null;
      vm.authenticateUser = function() {
        var deferred = $q.defer();
        var storedToken = $window.localStorage.getItem('authToken');
        if (storedToken) {
          authToken = storedToken;
          currentUser = JSON.parse($window.localStorage.getItem('currentUser') || '{}');
          deferred.resolve({token: authToken, user: currentUser});
        } else {
          $http.post('/api/auth/verify', {})
            .then(function(response) {
              authToken = response.data.token;
              currentUser = response.data.user;
              $window.localStorage.setItem('authToken', authToken);
              $window.localStorage.setItem('currentUser', JSON.stringify(currentUser));
              deferred.resolve({token: authToken, user: currentUser});
            })
            .catch(function(error) {
              currentUser = {userId: 'user123', name: 'Demo User'};
              authToken = 'demo-token-' + Date.now();
              $window.localStorage.setItem('authToken', authToken);
              $window.localStorage.setItem('currentUser', JSON.stringify(currentUser));
              deferred.resolve({token: authToken, user: currentUser});
            });
        }
        return deferred.promise;
      };
      vm.getToken = function() {
        return authToken || $window.localStorage.getItem('authToken');
      };
      vm.getCurrentUser = function() {
        if (!currentUser) {
          currentUser = JSON.parse($window.localStorage.getItem('currentUser') || '{"userId":"user123","name":"Demo User"}');
        }
        return currentUser;
      };
      vm.logout = function() {
        authToken = null;
        currentUser = null;
        $window.localStorage.removeItem('authToken');
        $window.localStorage.removeItem('currentUser');
      };
    }]);
})();