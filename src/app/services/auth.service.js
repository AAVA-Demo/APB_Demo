(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
this.getToken=function(){
return $window.sessionStorage.getItem('authToken');};
this.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);};
this.clearToken=function(){
$window.sessionStorage.removeItem('authToken');};
this.isAuthenticated=function(){
return!!this.getToken();};
}]);
})();