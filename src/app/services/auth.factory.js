(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$http','$window','API_ENDPOINTS',function($http,$window,API_ENDPOINTS){
var authToken=null;
function isAuthenticated(){
return authToken!==null||$window.sessionStorage.getItem('authToken')!==null;
}
function getAuthToken(){
if(!authToken){
authToken=$window.sessionStorage.getItem('authToken');
}
return authToken;
}
function setAuthToken(token){
authToken=token;
$window.sessionStorage.setItem('authToken',token);
}
function clearAuthToken(){
authToken=null;
$window.sessionStorage.removeItem('authToken');
}
return{isAuthenticated:isAuthenticated,getAuthToken:getAuthToken,setAuthToken:setAuthToken,clearAuthToken:clearAuthToken};
}]);
})();