(function() {
'use strict';
angular.module('creditCardApp').factory('authInterceptor', ['$q', 'authService', function($q, authService) {
return {
request: function(config) {
const token = authService.getToken();
if (token) {
config.headers.Authorization = 'Bearer ' + token;
}
return config;
},
responseError: function(rejection) {
if (rejection.status === 401) {
authService.clearToken();
}
return $q.reject(rejection);
}
};
}]);
})();