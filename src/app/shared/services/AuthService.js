(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var tokenKey='authToken';
this.init=function(){
var token=$window.localStorage.getItem(tokenKey);
if(!token){
var mockToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIiwiaWF0IjoxNjAwMDAwMDAwfQ.mock';
$window.localStorage.setItem(tokenKey,mockToken);
}
};
this.getToken=function(){
return $window.localStorage.getItem(tokenKey);
};
this.setToken=function(token){
$window.localStorage.setItem(tokenKey,token);
};
this.clearToken=function(){
$window.localStorage.removeItem(tokenKey);
};
}]);
})();