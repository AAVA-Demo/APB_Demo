(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
const self=this;
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-auth-token-12345';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.isAuthenticated=function(){
return !!self.getToken();
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();