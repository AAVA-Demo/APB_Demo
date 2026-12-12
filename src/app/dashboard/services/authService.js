(function() {
'use strict';
angular.module('dashboard').service('authService', ['$http', '$window', function($http, $window) {
var self = this;
this.authenticate = function(credentials) {
return $http.post('/api/auth/login', credentials).then(function(response) {
if (response.data && response.data.authToken) {
$window.localStorage.setItem('authToken', response.data.authToken);
$window.localStorage.setItem('userId', response.data.userId);
return response.data;
}
throw new Error('Authentication failed');
});
};
this.getAuthToken = function() {
return $window.localStorage.getItem('authToken');
};
this.getUserId = function() {
return $window.localStorage.getItem('userId') || 'user123';
};
this.logout = function() {
$window.localStorage.removeItem('authToken');
$window.localStorage.removeItem('userId');
};
this.isAuthenticated = function() {
return !!self.getAuthToken();
};
}]);
})();