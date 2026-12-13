(function() {
'use strict';
angular.module('creditCardApp.cardManagement').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
const service = this;
service.validateSession = function() {
const deferred = $q.defer();
const token = $window.sessionStorage.getItem('authToken') || 'mock-user-123';
if (token) {
deferred.resolve('user-123');
} else {
deferred.reject('No valid session');
}
return deferred.promise;
};
}]);
})();