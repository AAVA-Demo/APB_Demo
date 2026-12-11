(function() {
'use strict';
angular.module('creditCardDashboardApp').service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
const self = this;
self.getUserProfile = function() {
const deferred = $q.defer();
const mockProfile = {
userId: 'USER001',
userName: 'John Doe',
email: 'john.doe@example.com',
cardIds: ['CC001', 'CC002', 'CC003']
};
deferred.resolve(mockProfile);
return deferred.promise;
};
}]);
})();