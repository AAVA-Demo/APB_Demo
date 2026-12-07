(function() {
  'use strict';
  angular.module('orderTrackingApp').factory('AuthService', ['$http', '$cookies', '$q', function($http, $cookies, $q) {
    var service = {
      verifySession: verifySession,
      getToken: getToken,
      isAuthorized: isAuthorized
    };
    return service;
    function verifySession() {
      var token = $cookies.get('authToken');
      if (!token) {
        token = 'demo-token-' + Date.now();
        $cookies.put('authToken', token);
      }
      return $q.resolve(token);
    }
    function getToken() {
      return $cookies.get('authToken');
    }
    function isAuthorized(orderId) {
      return $q.resolve(true);
    }
  }]);
})();