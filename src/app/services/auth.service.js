(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var tokenKey='cc_auth_token';
this.getToken=function(){
return $window.localStorage.getItem(tokenKey)||'mock-token-12345';
};
this.setToken=function(token){
$window.localStorage.setItem(tokenKey,token);
};
this.logout=function(){
$window.localStorage.removeItem(tokenKey);
$window.location.href='#!/dashboard';
};
this.isAuthenticated=function(){
return!!this.getToken();
};
}]);
})();