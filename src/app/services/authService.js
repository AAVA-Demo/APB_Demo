(function(){
'use strict';
angular.module('creditCardApp').service('authService',['$window','$http',function($window,$http){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
return token;
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
self.clearToken=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();