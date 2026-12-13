(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$window','$http',function($window,$http){
var token=null;
function getAuthToken(){
if(!token){
token=$window.localStorage.getItem('authToken')||'mock-jwt-token-12345';
}
return token;
}
function setAuthToken(newToken){
token=newToken;
$window.localStorage.setItem('authToken',newToken);
}
function validateSession(){
return!!getAuthToken();
}
$http.defaults.headers.common['Authorization']='Bearer '+getAuthToken();
return{getAuthToken:getAuthToken,setAuthToken:setAuthToken,validateSession:validateSession};
}]);
})();