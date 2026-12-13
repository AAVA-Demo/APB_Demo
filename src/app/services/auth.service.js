(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthService', ['$window', function($window) {
    var service = {
      validateSession: validateSession,
      getAuthToken: getAuthToken,
      setAuthToken: setAuthToken
    };
    return service;
    function validateSession() {
      var token = $window.localStorage.getItem('authToken');
      var expiry = $window.localStorage.getItem('sessionExpiry');
      if (!token || !expiry) {
        return false;
      }
      var expiryDate = new Date(expiry);
      if (expiryDate < new Date()) {
        return false;
      }
      return true;
    }
    function getAuthToken() {
      return $window.localStorage.getItem('authToken') || 'demo-token-12345';
    }
    function setAuthToken(token, expiry) {
      $window.localStorage.setItem('authToken', token);
      $window.localStorage.setItem('sessionExpiry', expiry);
    }
  }]);
})();