angular.module('creditCardApp')
  .service('AuthService', ['$http', '$window', '$q', 'API_BASE_URL', function($http, $window, $q, API_BASE_URL) {
    var self = this;
    this.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      var expiry = $window.localStorage.getItem('sessionExpiry');
      if (token && expiry && new Date(expiry) > new Date()) {
        deferred.resolve(true);
      } else {
        $window.localStorage.removeItem('authToken');
        $window.localStorage.removeItem('sessionExpiry');
        deferred.reject('Session expired');
      }
      return deferred.promise;
    };
    this.login = function(credentials) {
      return $http.post(API_BASE_URL + '/auth/login', credentials)
        .then(function(response) {
          $window.localStorage.setItem('authToken', response.data.token);
          $window.localStorage.setItem('sessionExpiry', response.data.expiry);
          return response.data;
        });
    };
    this.logout = function() {
      $window.localStorage.removeItem('authToken');
      $window.localStorage.removeItem('sessionExpiry');
    };
  }]);