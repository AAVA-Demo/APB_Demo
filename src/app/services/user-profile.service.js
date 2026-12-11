(function() {
'use strict';
angular.module('creditCardApp').service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getUserProfile = function() {
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockProfile = {userId: 'user123', userName: 'John Doe', email: 'john.doe@example.com', cardIds: ['card1', 'card2', 'card3']};
deferred.resolve(mockProfile);
});
return deferred.promise;
};
}]);
})();