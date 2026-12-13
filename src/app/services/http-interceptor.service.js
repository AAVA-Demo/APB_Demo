(function(){
'use strict';
angular.module('creditCardApp').factory('HttpInterceptorService',['$q','$injector','NotificationService',function($q,$injector,NotificationService){
return{
request:function(config){
const AuthService=$injector.get('AuthService');
const token=AuthService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401||rejection.status===403){
const AuthService=$injector.get('AuthService');
NotificationService.error('Session expired. Please login again.');
AuthService.logout();
}else if(rejection.status>=500){
NotificationService.error('Server error. Please try again later.');
}else if(rejection.status===400){
NotificationService.warning('Invalid request. Please check your input.');
}
console.error('HTTP Error:',rejection);
return $q.reject(rejection);
}
};
}]);
})();