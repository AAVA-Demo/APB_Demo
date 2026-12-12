(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q','API_ENDPOINTS',function($http,$window,$q,API_ENDPOINTS){
var self=this;
self.validateSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(!token){
deferred.reject('No token found');
return deferred.promise;
}
$http.get(API_ENDPOINTS.AUTH_VALIDATE,{headers:{'Authorization':'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
}]);
})();