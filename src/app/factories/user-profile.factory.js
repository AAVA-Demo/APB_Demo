angular.module('creditCardApp').factory('userProfileFactory', ['$http', '$q', 'authFactory', function($http, $q, authFactory) {
const factory = {};
let cachedProfile = null;
factory.getUserProfile = function() {
const deferred = $q.defer();
if (cachedProfile) {
deferred.resolve(cachedProfile);
return deferred.promise;
}
$http.get('/api/user/profile', {headers: authFactory.getAuthHeaders()}).then(function(response) {
const mockProfile = {userId: 'U001', userName: 'John Doe', ownedCardIds: ['C001', 'C002', 'C003'], preferences: {}};
cachedProfile = mockProfile;
deferred.resolve(mockProfile);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);