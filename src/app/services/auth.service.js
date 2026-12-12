(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var self=this;
self.isAuthenticated=function(){
return !!$window.sessionStorage.getItem('authToken');
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
self.getUserId=function(){
return $window.sessionStorage.getItem('userId')||'user123';
};
self.mockLogin=function(){
self.setToken('mock-jwt-token-'+Date.now());
$window.sessionStorage.setItem('userId','user123');
};
self.logout=function(){
$window.sessionStorage.clear();
};
}]);
})();