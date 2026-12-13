(function() {
'use strict';
angular.module('creditCardApp')
.service('AuthService', ['$http', '$window', '$location', 'ApiGatewayService', function($http, $window, $location, ApiGatewayService) {
var self = this;
this.validateSession = function() {
var token = $window.localStorage.getItem('authToken');
if (!token) {
token = 'mock-jwt-token-' + Date.now();
$window.localStorage.setItem('authToken', token);
}
return token;
};
this.getToken = function() {
return $window.localStorage.getItem('authToken');
};
this.logout = function() {
$window.localStorage.removeItem('authToken');
$location.path('/login');
};
}]);
})();