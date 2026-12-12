(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$q','$window',function($http,$q,$window){
var self=this;
self.validateSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(token){
deferred.resolve(token);
}else{
var mockToken='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',mockToken);
deferred.resolve(mockToken);
}
return deferred.promise;
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
self.clearToken=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();