(function() {
'use strict';
angular.module('creditCardApp').service('authService', AuthService);
AuthService.$inject = ['$http', '$window', '$q', 'API_CONFIG'];
function AuthService($http, $window, $q, API_CONFIG) {
var vm = this;
vm.validateSession = validateSession;
vm.getToken = getToken;
function validateSession() {
var token = getToken();
if (!token) {
return $q.reject('No token found');
}
return $http.get(API_CONFIG.baseUrl + '/auth/validate', {
headers: { 'Authorization': 'Bearer ' + token },
timeout: API_CONFIG.timeout
}).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Session validation error:', error);
return $q.reject(error);
});
}
function getToken() {
return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
}
}
})();