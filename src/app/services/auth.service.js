(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$q',function($window,$q){
var self=this;
self.validateSession=function(){
var deferred=$q.defer();
var token=$window.localStorage.getItem('authToken');
if(token){
deferred.resolve({valid:true,token:token});
}else{
deferred.reject({valid:false});
}
return deferred.promise;
};
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
}]);
})();