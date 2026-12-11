(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q','API_CONFIG',function($http,$window,$q,API_CONFIG){
var self=this;
self.validateUser=function(){
var deferred=$q.defer();
var token=$window.localStorage.getItem('authToken');
if(!token){
deferred.reject('No token found');
return deferred.promise;
}
$http.get(API_CONFIG.baseUrl+'/auth/validate',{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.getToken=function(){
return $window.localStorage.getItem('authToken');
};
self.clearToken=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();