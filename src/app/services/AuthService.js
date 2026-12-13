(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', ['$http', '$window', function($http, $window) {
var self = this;
self.validateSession = function() {
var token = $window.localStorage.getItem('authToken');
if (!token) {
return false;
}
return true;
};
self.getToken = function() {
return $window.localStorage.getItem('authToken') || 'mock-token-12345';
};
self.getUserId = function() {
return $window.localStorage.getItem('userId') || 'user-001';
};
self.setToken = function(token) {
$window.localStorage.setItem('authToken', token);
};
self.setUserId = function(userId) {
$window.localStorage.setItem('userId', userId);
};
self.logout = function() {
$window.localStorage.removeItem('authToken');
$window.localStorage.removeItem('userId');
};
}]);
})();