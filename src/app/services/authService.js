(function(){
'use strict';
angular.module('creditCardApp').service('authService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(token){return $q.resolve(token);}
return $q.reject('No token');};
self.setToken=function(token){$window.sessionStorage.setItem('authToken',token);};
self.clearToken=function(){$window.sessionStorage.removeItem('authToken');};
}]);
})();