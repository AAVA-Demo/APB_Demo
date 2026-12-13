(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$window'];
function AuthService($window){
var tokenKey='authToken';
this.getToken=function(){
return $window.localStorage.getItem(tokenKey)||'mock-jwt-token';};
this.setToken=function(token){
$window.localStorage.setItem(tokenKey,token);};
this.clearToken=function(){
$window.localStorage.removeItem(tokenKey);};
this.isAuthenticated=function(){
return!!this.getToken();};}
})();