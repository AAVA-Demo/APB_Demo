(function() {
'use strict';
angular.module('creditCardApp').service('authService', ['$window', function($window) {
const TOKEN_KEY = 'auth_token';
this.getToken = function() {
return $window.localStorage.getItem(TOKEN_KEY) || 'mock-token-12345';
};
this.setToken = function(token) {
$window.localStorage.setItem(TOKEN_KEY, token);
};
this.clearToken = function() {
$window.localStorage.removeItem(TOKEN_KEY);
};
this.isAuthenticated = function() {
return !!this.getToken();
};
}]);
})();