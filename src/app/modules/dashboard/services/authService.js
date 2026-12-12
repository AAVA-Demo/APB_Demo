(function(){
'use strict';
angular.module('dashboardModule')
.service('AuthService',['$http','$q','$window',function($http,$q,$window){
const self=this;
self.validateSession=function(){
const deferred=$q.defer();
const token=$window.sessionStorage.getItem('authToken');
if(!token){
deferred.reject({message:'No token found'});
return deferred.promise;
}
$http.get('/api/auth/validate',{headers:{Authorization:'Bearer '+token}}).then(function(response){
deferred.resolve({userId:response.data.userId,token:token,expiresAt:response.data.expiresAt});
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
self.clearToken=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();