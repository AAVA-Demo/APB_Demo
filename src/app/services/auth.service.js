(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$window','$q','API_CONFIG',function($http,$window,$q,API_CONFIG){
var tokenKey='authToken';
function getToken(){
return $window.sessionStorage.getItem(tokenKey)||'mock-token-12345';
}
function setToken(token){
$window.sessionStorage.setItem(tokenKey,token);
}
function validateSession(){
var token=getToken();
if(!token){
setToken('mock-token-12345');
}
return token;
}
function clearSession(){
$window.sessionStorage.removeItem(tokenKey);
}
return{validateSession:validateSession,getToken:getToken,setToken:setToken,clearSession:clearSession};
}]);
})();