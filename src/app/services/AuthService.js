(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$window',function($http,$window){
var token=null;
function getToken(){
if(!token){token=$window.localStorage.getItem('authToken');}
return token;}
function setToken(t){
token=t;
$window.localStorage.setItem('authToken',t);}
function clearToken(){
token=null;
$window.localStorage.removeItem('authToken');}
function isAuthenticated(){
return !!getToken();}
return{getToken:getToken,setToken:setToken,clearToken:clearToken,isAuthenticated:isAuthenticated};
}]);
})();