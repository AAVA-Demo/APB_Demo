angular.module('creditCardApp').factory('authFactory', ['$http', '$window', function($http, $window) {
const factory = {};
factory.getToken = function() {
return $window.localStorage.getItem('authToken') || 'mock-token-12345';
};
factory.setToken = function(token) {
$window.localStorage.setItem('authToken', token);
};
factory.clearToken = function() {
$window.localStorage.removeItem('authToken');
};
factory.getAuthHeaders = function() {
return {'Authorization': 'Bearer ' + factory.getToken(), 'Content-Type': 'application/json'};
};
return factory;
}]);