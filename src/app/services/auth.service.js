(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', AuthService);
AuthService.$inject = ['$window', '$q'];
function AuthService($window, $q) {
var vm = this;
vm.isAuthenticated = isAuthenticated;
vm.getToken = getToken;
vm.mockLogin = mockLogin;
vm.getUserId = getUserId;
function isAuthenticated() {
return !!$window.sessionStorage.getItem('authToken');
}
function getToken() {
return $window.sessionStorage.getItem('authToken');
}
function mockLogin() {
$window.sessionStorage.setItem('authToken', 'mock-jwt-token-12345');
$window.sessionStorage.setItem('userId', 'user-001');
}
function getUserId() {
return $window.sessionStorage.getItem('userId') || 'user-001';
}
}
})();