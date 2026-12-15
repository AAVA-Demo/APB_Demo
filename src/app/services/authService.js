(function() {
'use strict';
angular.module('creditCardApp').service('AuthService', ['$window', '$q', function($window, $q) {
var self = this;
self.validateSession = function() {
var deferred = $q.defer();
var userId = $window.sessionStorage.getItem('userId');
if (userId) {
deferred.resolve(userId);
} else {
var mockUserId = 'user123';
$window.sessionStorage.setItem('userId', mockUserId);
deferred.resolve(mockUserId);
}
return deferred.promise;
};
self.getUserId = function() {
return $window.sessionStorage.getItem('userId') || 'user123';
};
}]);
})();