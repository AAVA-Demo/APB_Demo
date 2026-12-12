(function(){
'use strict';
angular.module('commonModule')
.service('authService',['$window','$http',function($window,$http){
var self=this;
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-token-12345';
};
self.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
self.clearToken=function(){
$window.localStorage.removeItem('authToken');
};
self.isAuthenticated=function(){
return !!self.getToken();
};
}]);
})();