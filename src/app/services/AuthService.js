(function() {
'use strict';
angular.module('creditCardDashboardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
const self = this;
self.verifyAuth = function() {
const deferred = $q.defer();
const token = $window.localStorage.getItem('authToken');
if (token) {
deferred.resolve(token);
} else {
const mockToken = 'mock-auth-token-' + Date.now();
$window.localStorage.setItem('authToken', mockToken);
deferred.resolve(mockToken);
}
return deferred.promise;
};
self.getAuthToken = function() {
return $window.localStorage.getItem('authToken');
};
self.logout = function() {
$window.localStorage.removeItem('authToken');
};
}]);
})();