(function(){
'use strict';
angular.module('creditCardApp')
.service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.isAuthenticated=function(){
var token=$window.sessionStorage.getItem('authToken');
return!!token;
};
self.validateToken=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(!token){deferred.reject('No token');return deferred.promise;}
$http.post('/api/auth/validate',{token:token}).then(function(response){
if(response.data.valid){deferred.resolve(true);}else{deferred.reject('Invalid token');}
},function(error){deferred.reject(error);});
return deferred.promise;
};
self.login=function(credentials){
var deferred=$q.defer();
$http.post('/api/auth/login',credentials).then(function(response){
$window.sessionStorage.setItem('authToken',response.data.token);
deferred.resolve(response.data);
},function(error){deferred.reject(error);});
return deferred.promise;
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();