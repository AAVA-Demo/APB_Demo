(function(){
'use strict';
angular.module('creditCardApp')
.factory('AuthService',['$window','$http',function($window,$http){
var token='mock-jwt-token-12345';
function getAuthToken(){
return token;
}
function setAuthToken(newToken){
token=newToken;
$window.localStorage.setItem('authToken',newToken);
}
function clearAuthToken(){
token=null;
$window.localStorage.removeItem('authToken');
}
function isAuthenticated(){
return !!token;
}
return{getAuthToken:getAuthToken,setAuthToken:setAuthToken,clearAuthToken:clearAuthToken,isAuthenticated:isAuthenticated};
}])
.factory('AuthInterceptor',['AuthService',function(AuthService){
return{
request:function(config){
var token=AuthService.getAuthToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(response){
if(response.status===401){
AuthService.clearAuthToken();
}
return Promise.reject(response);
}
};
}])
.config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
}]);
})();