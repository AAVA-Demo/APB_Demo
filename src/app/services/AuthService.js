(function() {
'use strict';
angular.module('creditCardApp')
.service('AuthService', ['$http', '$window', function($http, $window) {
var self = this;
self.isAuthenticated = function() {
var token = $window.sessionStorage.getItem('authToken');
return !!token;
};
self.authenticate = function() {
var mockToken = 'mock-jwt-token-' + Date.now();
$window.sessionStorage.setItem('authToken', mockToken);
return mockToken;
};
self.validateToken = function() {
var token = $window.sessionStorage.getItem('authToken');
if (!token) {
return false;
}
return true;
};
self.getToken = function() {
return $window.sessionStorage.getItem('authToken');
};
self.logout = function() {
$window.sessionStorage.removeItem('authToken');
};
}])
.factory('authInterceptor', ['$window', function($window) {
return {
request: function(config) {
var token = $window.sessionStorage.getItem('authToken');
if (token) {
config.headers = config.headers || {};
config.headers.Authorization = 'Bearer ' + token;
}
return config;
},
responseError: function(response) {
if (response.status === 401) {
$window.sessionStorage.removeItem('authToken');
}
return response;
}
};
}])
.config(['$httpProvider', function($httpProvider) {
$httpProvider.interceptors.push('authInterceptor');
}]);
})();