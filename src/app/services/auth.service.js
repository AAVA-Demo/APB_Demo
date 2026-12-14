(function() {
  'use strict';
  angular.module('fraudAlertApp').service('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
    var baseUrl = '/api/auth';
    var tokenKey = 'authToken';
    this.verifyIdentity = function(customerId) {
      return $http.post(baseUrl + '/verify', {customerId: customerId}).then(function(response) {
        $window.sessionStorage.setItem(tokenKey, response.data.token);
        return response.data.token;
      });
    };
    this.performStepUpAuth = function(customerId) {
      return $http.post(baseUrl + '/step-up', {customerId: customerId}).then(function(response) {
        $window.sessionStorage.setItem(tokenKey, response.data.token);
        return response.data.token;
      });
    };
    this.getToken = function() {
      return $window.sessionStorage.getItem(tokenKey);
    };
    this.isAuthenticated = function() {
      return !!this.getToken();
    };
  }]);
})();