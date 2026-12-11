(function() {
'use strict';
angular.module('creditCardApp')
.service('UserProfileService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
let cachedProfile = null;
this.getUserProfile = function() {
if (cachedProfile) {
return $q.resolve(cachedProfile);
}
return $http.get(API_BASE_URL + '/user/profile')
.then(function(response) {
cachedProfile = response.data;
return response.data;
});
};
this.clearCache = function() {
cachedProfile = null;
};
}]);
})();