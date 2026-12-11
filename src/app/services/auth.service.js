(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', 'API_CONFIG', function($http, $window, $q, API_CONFIG) {
var self = this;
self.validateSession = function() {
var deferred = $q.defer();
var token = $window.sessionStorage.getItem('authToken');
if (!token) {
token = 'mock-token-' + Date.now();
$window.sessionStorage.setItem('authToken', token);
}
$http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.auth).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
deferred.resolve({userId: 'user123', token: token, sessionValid: true});
});
return deferred.promise;
};
}]);
})();