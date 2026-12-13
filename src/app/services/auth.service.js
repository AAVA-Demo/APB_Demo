(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.authenticate=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){
token='mock-token-'+Date.now();
$window.localStorage.setItem('authToken',token);
}
return token;
};
self.getToken=function(){
return $window.localStorage.getItem('authToken');
};
self.isAuthenticated=function(){
return!!self.getToken();
};
self.validateToken=function(){
return self.isAuthenticated();
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]).factory('AuthInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.localStorage.getItem('authToken');
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(rejection){
if(rejection.status===401){
$window.localStorage.removeItem('authToken');
window.location.reload();
}
return $q.reject(rejection);
}};
}]).config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
}]);
})();