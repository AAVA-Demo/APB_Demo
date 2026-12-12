(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){return $q.reject('No token')}
var expiresAt=$window.sessionStorage.getItem('expiresAt');
if(expiresAt&&new Date(expiresAt)<new Date()){return $q.reject('Token expired')}
return $q.resolve({isAuthenticated:true,token:token});
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken')||'mock-token-12345';
};
self.setToken=function(token,expiresAt){
$window.sessionStorage.setItem('authToken',token);
$window.sessionStorage.setItem('expiresAt',expiresAt);
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
$window.sessionStorage.removeItem('expiresAt');
};
}]);
})();