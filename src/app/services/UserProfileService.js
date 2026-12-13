(function() {
'use strict';
angular.module('creditCardApp').service('UserProfileService', ['$http', 'AuthService', function($http, AuthService) {
var self = this;
self.getUserProfile = function(userId) {
return $http.get('/api/users/' + userId + '/profile', {
headers: {'Authorization': 'Bearer ' + AuthService.getToken()}
}).then(function(response) {
return response.data;
}, function(error) {
return {userId: userId, linkedCardIds: ['card-001', 'card-002', 'card-003']};
});
};
}]);
})();