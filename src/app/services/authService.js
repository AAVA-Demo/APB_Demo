(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){
return $q.reject('No token found');
}
return $q.resolve(true);
};
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token-12345';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
}]);
})();