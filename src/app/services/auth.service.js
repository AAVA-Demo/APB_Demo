(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var self=this;
self.getAuthToken=function(){
return $window.localStorage.getItem('authToken')||'';
};
self.setAuthToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.isAuthenticated=function(){
return!!self.getAuthToken();
};
self.mockLogin=function(){
self.setAuthToken('mock-jwt-token-'+Date.now());
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();