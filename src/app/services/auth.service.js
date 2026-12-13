(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$window',function($window){
var service={getToken:getToken,setToken:setToken,clearToken:clearToken};
return service;
function getToken(){
return $window.sessionStorage.getItem('authToken')||'mock-jwt-token-12345';
}
function setToken(token){
$window.sessionStorage.setItem('authToken',token);
}
function clearToken(){
$window.sessionStorage.removeItem('authToken');
}
}]);
})();