(function() {
'use strict';
angular.module('creditCardApp.cardManagement').service('UserProfileService', UserProfileService);
UserProfileService.$inject = ['$q', 'AuthService'];
function UserProfileService($q, AuthService) {
var vm = this;
vm.getUserProfile = getUserProfile;
function getUserProfile(userId) {
var deferred = $q.defer();
var profile = {
userId: userId,
name: 'John Doe',
email: 'john.doe@example.com',
cardIds: ['card-001', 'card-002', 'card-003']
};
deferred.resolve(profile);
return deferred.promise;
}
}
})();