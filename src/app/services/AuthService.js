(function() {
'use strict';
angular.module('creditCardApp').factory('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
var service = {
validateSession: validateSession,
validateUser: validateUser,
getUserId: getUserId
};
return service;
function validateSession() {
var deferred = $q.defer();
var token = $window.localStorage.getItem('authToken');
if (token) {
deferred.resolve({valid: true, userId: getUserId()});
} else {
deferred.reject({valid: false, message: 'No valid session'});
}
return deferred.promise;
}
function validateUser() {
return validateSession();
}
function getUserId() {
return $window.localStorage.getItem('userId') || 'user123';
}
}]);
})();