(function() {
'use strict';
angular.module('creditCardApp')
.service('AuthService', ['$http', '$window', 'API_BASE_URL', function($http, $window, API_BASE_URL) {
this.login = function(credentials) {
return $http.post(API_BASE_URL + '/auth/login', credentials)
.then(function(response) {
$window.localStorage.setItem('authToken', response.data.token);
return response.data;
});
};
this.logout = function() {
$window.localStorage.removeItem('authToken');
};
this.isAuthenticated = function() {
return !!$window.localStorage.getItem('authToken');
};
}]);
})();