(function(){
'use strict';
angular.module('creditCardApp')
.factory('AuthService',['$http','$window',function($http,$window){
var token=null;
function authenticate(){
var storedToken=$window.sessionStorage.getItem('authToken');
if(storedToken){
token=storedToken;
}else{
token='demo-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
return token;
}
function getToken(){
if(!token){
authenticate();
}
return token;
}
function isAuthenticated(){
return!!getToken();
}
function logout(){
token=null;
$window.sessionStorage.removeItem('authToken');
}
return{authenticate:authenticate,getToken:getToken,isAuthenticated:isAuthenticated,logout:logout};
}])
.factory('AuthInterceptor',['$q','$window','AuthService',function($q,$window,AuthService){
return{
request:function(config){
var token=AuthService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(rejection){
if(rejection.status===401){
AuthService.logout();
$window.location.href='#!/dashboard';
}
return $q.reject(rejection);
}
};
}])
.config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
}]);
})();