(function() {
'use strict';
angular.module('creditCardApp')
.service('UserProfileService', ['$http', '$q', function($http, $q) {
var self = this;
var cachedProfile = null;
self.getUserProfile = function() {
if (cachedProfile) {
return $q.resolve(cachedProfile);
}
return $http.get('/api/user/profile').then(function(response) {
cachedProfile = response.data;
return cachedProfile;
}, function(error) {
var mockProfile = {
userId: 'user-001',
userName: 'John Doe',
associatedCardIds: ['card-001', 'card-002', 'card-003']
};
cachedProfile = mockProfile;
return mockProfile;
});
};
}]);
})();