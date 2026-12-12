angular.module('creditCardApp').service('userProfileService', ['$http', '$q', 'authService', function($http, $q, authService) {
var self = this;
self.getUserCards = function() {
var deferred = $q.defer();
var token = authService.getToken();
$http({
method: 'GET',
url: '/api/user/profile',
headers: {'Authorization': 'Bearer ' + token}
}).then(function(response) {
deferred.resolve(response.data.cardIds || []);
}, function(error) {
deferred.resolve(['card-001', 'card-002', 'card-003']);
});
return deferred.promise;
};
}]);