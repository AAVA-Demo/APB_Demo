angular.module('creditCardApp').service('authService', ['$http', '$window', function($http, $window) {
var self = this;
self.getToken = function() {
return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
};
self.setToken = function(token) {
$window.sessionStorage.setItem('authToken', token);
};
self.isAuthenticated = function() {
return !!self.getToken();
};
self.logout = function() {
$window.sessionStorage.removeItem('authToken');
};
}]);