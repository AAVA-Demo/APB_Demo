(function(){
'use strict';
angular.module('creditCardApp').factory('authService',['$http','$window','$q',function($http,$window,$q){
const TOKEN_KEY='cc_auth_token';
const service={
login:login,
logout:logout,
isAuthenticated:isAuthenticated,
getToken:getToken,
setToken:setToken
};
return service;
function login(){
const mockToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NTYiLCJleHAiOjE3MzAwMDAwMDB9';
setToken(mockToken);
return $q.resolve({token:mockToken});
}
function logout(){
$window.localStorage.removeItem(TOKEN_KEY);
}
function isAuthenticated(){
const token=getToken();
return!!token;
}
function getToken(){
return $window.localStorage.getItem(TOKEN_KEY);
}
function setToken(token){
$window.localStorage.setItem(TOKEN_KEY,token);
}
}]);
$http.interceptors.push(['$q','$window',function($q,$window){
return{
request:function(config){
const token=$window.localStorage.getItem('cc_auth_token');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.localStorage.removeItem('cc_auth_token');
$window.location.href='#!/dashboard';
}
return $q.reject(rejection);
}
};
}]);
})();