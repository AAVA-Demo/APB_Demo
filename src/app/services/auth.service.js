(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
const TOKEN_KEY='authToken';
this.isAuthenticated=function(){
const token=$window.localStorage.getItem(TOKEN_KEY);
return!!token;
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY)||'mock-auth-token-12345';
};
this.setToken=function(token){
$window.localStorage.setItem(TOKEN_KEY,token);
};
this.clearToken=function(){
$window.localStorage.removeItem(TOKEN_KEY);
};
if(!this.getToken()){
this.setToken('mock-auth-token-12345');
}
}]);
})();