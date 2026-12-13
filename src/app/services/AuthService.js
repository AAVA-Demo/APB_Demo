(function(){
'use strict';
angular.module('creditCardApp.shared').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$q'];
function AuthService($http,$window,$q){
var vm=this;
vm.validateAuth=validateAuth;
vm.getToken=getToken;
vm.setToken=setToken;
function validateAuth(){
var deferred=$q.defer();
var token=getToken();
if(token){
deferred.resolve(token);
}else{
deferred.reject('No authentication token found');
}
return deferred.promise;
}
function getToken(){
return $window.sessionStorage.getItem('authToken')||'mock-auth-token-12345';
}
function setToken(token){
$window.sessionStorage.setItem('authToken',token);
}
}
$http.defaults.headers.common['Authorization']='Bearer '+AuthService.prototype.getToken();
})();