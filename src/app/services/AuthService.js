(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.isAuthenticated = function() {
        return !!self.getToken();
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
      };
    }])
    .factory('AuthInterceptor', ['AuthService', function(AuthService) {
      return {
        request: function(config) {
          if (AuthService.isAuthenticated()) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + AuthService.getToken();
          }
          return config;
        },
        responseError: function(response) {
          if (response.status === 401) {
            AuthService.logout();
          }
          return Promise.reject(response);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
    }]);