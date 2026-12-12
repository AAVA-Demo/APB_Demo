(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', '$q', function($window, $http, $q) {
      var self = this;
      var TOKEN_KEY = 'auth_token';
      var USER_KEY = 'user_data';
      
      this.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem(TOKEN_KEY);
        if (token) {
          deferred.resolve({valid: true, token: token});
        } else {
          deferred.reject({valid: false});
        }
        return deferred.promise;
      };
      
      this.isAuthenticated = function() {
        return !!$window.localStorage.getItem(TOKEN_KEY);
      };
      
      this.mockLogin = function() {
        var mockToken = 'mock-jwt-token-' + Date.now();
        var mockUser = {userId: 'user123', name: 'John Doe'};
        $window.localStorage.setItem(TOKEN_KEY, mockToken);
        $window.localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
      };
      
      this.getToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY);
      };
      
      this.getUser = function() {
        var userData = $window.localStorage.getItem(USER_KEY);
        return userData ? JSON.parse(userData) : null;
      };
      
      this.logout = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
        $window.localStorage.removeItem(USER_KEY);
      };
    }])
    .factory('authInterceptor', ['$window', '$q', function($window, $q) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem('auth_token');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            $window.localStorage.removeItem('auth_token');
            $window.location.href = '#!/login';
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('authInterceptor');
    }]);