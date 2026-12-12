(function(){
'use strict';
angular.module('creditCardApp')
.service('AuthenticationService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.isAuthenticated=function(){
var token=$window.sessionStorage.getItem('authToken');
return!!token;
};
self.validateSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(!token){deferred.reject('No session');return deferred.promise;}
$http.post('/api/auth/validate',{token:token}).then(function(response){
if(response.data.valid){deferred.resolve(true);}else{deferred.reject('Invalid session');}
},function(error){deferred.reject(error);});
return deferred.promise;
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
}]);
})();