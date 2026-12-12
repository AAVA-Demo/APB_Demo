(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$q',function($window,$q){
const self=this;
self.isAuthenticated=function(){
const token=$window.localStorage.getItem('authToken');
return !!token;
};
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-auth-token-12345';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
if(!self.isAuthenticated()){
self.setToken('mock-auth-token-12345');
}
}]);
})();