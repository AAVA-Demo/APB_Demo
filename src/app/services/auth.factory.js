(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$http', '$window', 'API_CONFIG', function($http, $window, API_CONFIG) {
      var TOKEN_KEY = 'cc_auth_token';
      var USER_KEY = 'cc_user_id';
      return {
        isAuthenticated: function() {
          var token = $window.sessionStorage.getItem(TOKEN_KEY);
          return !!token;
        },
        getToken: function() {
          return $window.sessionStorage.getItem(TOKEN_KEY);
        },
        getUserId: function() {
          return $window.sessionStorage.getItem(USER_KEY);
        },
        setAuth: function(token, userId) {
          $window.sessionStorage.setItem(TOKEN_KEY, token);
          $window.sessionStorage.setItem(USER_KEY, userId);
        },
        clearAuth: function() {
          $window.sessionStorage.removeItem(TOKEN_KEY);
          $window.sessionStorage.removeItem(USER_KEY);
        }
      };
    }])
    .factory('AuthInterceptor', ['$q', 'AuthFactory', function($q, AuthFactory) {
      return {
        request: function(config) {
          var token = AuthFactory.getToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            AuthFactory.clearAuth();
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
    }]);
})();