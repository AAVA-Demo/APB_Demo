(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$rootScope','$q'];
function AuthService($http,$window,$rootScope,$q){
const self=this;
self.getToken=function(){
const token=$window.localStorage.getItem('authToken');
if(!token){
$rootScope.$broadcast('auth:sessionExpired');
return $q.reject('No auth token');
}
return $q.resolve(token);
};
self.validateSession=function(){
const token=$window.localStorage.getItem('authToken');
if(!token){
return $q.reject('Session expired');
}
return $http.get('/api/auth/validate',{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
$window.localStorage.removeItem('authToken');
$rootScope.$broadcast('auth:sessionExpired');
return $q.reject(error);
});
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
}
})();