(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window',function($http,$window){
var self=this;
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.getUserId=function(){
return $window.localStorage.getItem('userId')||'user123';
};
self.isAuthenticated=function(){
return!!self.getToken();
};
}]);
})();