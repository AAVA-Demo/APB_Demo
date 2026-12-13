(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.token=null;
self.initialize=function(){
self.token=$window.localStorage.getItem('authToken')||'mock-jwt-token-'+Date.now();
$window.localStorage.setItem('authToken',self.token);
};
self.getAuthToken=function(){
return self.token;
};
self.setAuthHeader=function(config){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+self.getAuthToken();
return config;
};
}]);
})();