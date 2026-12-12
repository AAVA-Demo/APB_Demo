(function(){
'use strict';
angular.module('creditCardApp').service('AuthenticationService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateToken=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){return $q.reject('No token found');}
return $http.post('/api/auth/validate',{token:token}).then(function(response){
return response.data.valid;});};
self.login=function(credentials){
return $http.post('/api/auth/login',credentials).then(function(response){
if(response.data.token){$window.localStorage.setItem('authToken',response.data.token);}
return response.data;});};
self.logout=function(){
$window.localStorage.removeItem('authToken');};
}]);
})();