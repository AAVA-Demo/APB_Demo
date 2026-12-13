(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window',AuthFactory]);
function AuthFactory($window){
var service={getToken:getToken,setToken:setToken,removeToken:removeToken,isAuthenticated:isAuthenticated};
return service;
function getToken(){
return $window.localStorage.getItem('authToken');
}
function setToken(token){
$window.localStorage.setItem('authToken',token);
}
function removeToken(){
$window.localStorage.removeItem('authToken');
}
function isAuthenticated(){
return!!getToken();
}
}
})();