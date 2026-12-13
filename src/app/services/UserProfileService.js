(function() {
'use strict';
angular.module('creditCardApp')
.service('UserProfileService', ['$http', '$q', function($http, $q) {
var self = this;
self.getProfile = function() {
return $http.get('/api/user/profile')
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();