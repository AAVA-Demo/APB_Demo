(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token';
};
self.validateSession=function(){
var deferred=$q.defer();
var token=self.getToken();
if(token){
deferred.resolve(token);
}else{
deferred.reject('No valid session');
}
return deferred.promise;
};
self.attachToken=function(config){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+self.getToken();
return config;
};
}]);
})();