(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',AuthFactory);
AuthFactory.$inject=['$window','$http','$q'];
function AuthFactory($window,$http,$q){
var factory={getAuthToken:getAuthToken,getUserId:getUserId,isAuthenticated:isAuthenticated};
return factory;
function getAuthToken(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
return token;
}
function getUserId(){
var userId=$window.sessionStorage.getItem('userId');
if(!userId){
userId='user-'+Math.floor(Math.random()*1000);
$window.sessionStorage.setItem('userId',userId);
}
return userId;
}
function isAuthenticated(){
return!!$window.sessionStorage.getItem('authToken');
}
}
})();