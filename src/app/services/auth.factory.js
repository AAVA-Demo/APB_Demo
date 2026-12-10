(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
var token=null;
function getAuthToken(){
if(!token){token=$window.localStorage.getItem('authToken')||'mock-jwt-token-12345';}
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
return!!getAuthToken();
}
return{getAuthToken:getAuthToken,setAuthToken:setAuthToken,clearAuthToken:clearAuthToken,isAuthenticated:isAuthenticated};
}]);
})();