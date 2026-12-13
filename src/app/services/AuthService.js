(function() {
'use strict';
angular.module('creditCardApp')
.service('AuthService', ['$http', '$window', function($http, $window) {
var self = this;
self.isAuthenticated = function() {
return !!$window.sessionStorage.getItem('authToken');
};
self.getUserId = function() {
var token = $window.sessionStorage.getItem('authToken');
if (token) {
try {
var payload = JSON.parse(atob(token.split('.')[1]));
return payload.userId;
} catch (e) {
return null;
}
}
return null;
};
self.setToken = function(token) {
$window.sessionStorage.setItem('authToken', token);
};
self.clearToken = function() {
$window.sessionStorage.removeItem('authToken');
};
}]);
})();