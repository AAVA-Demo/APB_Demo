(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', ['$window', '$http', 'API_ENDPOINTS', function($window, $http, API_ENDPOINTS) {
var self = this;
self.getAuthToken = function() {
return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
};
self.setAuthToken = function(token) {
$window.localStorage.setItem('authToken', token);
};
self.clearAuthToken = function() {
$window.localStorage.removeItem('authToken');
};
self.isAuthenticated = function() {
return !!self.getAuthToken();
};
}]);
})();