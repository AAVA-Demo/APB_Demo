(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.isAuthenticated=function(){
var token=$window.localStorage.getItem('authToken');
return !!token;
};
self.getAuthToken=function(){
return $window.localStorage.getItem('authToken')||'mock-token-12345';
};
self.setAuthToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();