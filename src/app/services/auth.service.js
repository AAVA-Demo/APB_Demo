(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getAuthToken = function() {return API_CONFIG.authToken;};
self.isAuthenticated = function() {return !!API_CONFIG.authToken;};
}]);
})();