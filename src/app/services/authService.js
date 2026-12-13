(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$window','$q','API_ENDPOINTS',function($http,$window,$q,API_ENDPOINTS){
var authToken=null,userId=null;
function validateSession(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
$window.sessionStorage.setItem('userId','user123');
}
authToken=token;
userId=$window.sessionStorage.getItem('userId');
return $q.resolve({userId:userId,authToken:authToken});
}
function isAuthenticated(){
return!!$window.sessionStorage.getItem('authToken');
}
function getUserId(){
return $window.sessionStorage.getItem('userId')||'user123';
}
function getAuthToken(){
return $window.sessionStorage.getItem('authToken');
}
return{validateSession:validateSession,isAuthenticated:isAuthenticated,getUserId:getUserId,getAuthToken:getAuthToken};
}]);
})();