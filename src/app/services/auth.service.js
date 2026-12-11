(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http','$q',function($window,$http,$q){
var self=this;
self.verifyUser=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){
return $q.reject('No auth token');
}
var userId=$window.localStorage.getItem('userId')||'user123';
return $q.resolve(userId);
};
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token';
};
if(!$window.localStorage.getItem('authToken')){
$window.localStorage.setItem('authToken','mock-jwt-token');
$window.localStorage.setItem('userId','user123');
}
}]);
})();