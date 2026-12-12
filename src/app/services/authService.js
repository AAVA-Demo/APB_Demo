(function(){
'use strict';
angular.module('creditCardApp').factory('authService',['$http','$window',function($http,$window){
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
}])
.factory('authInterceptor',['$q','authService',function($q,authService){
return{request:function(config){
var token=authService.getToken();
if(token){config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401){authService.clearToken();}
return $q.reject(rejection);}};
}])
.config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('authInterceptor');
}]);
})();