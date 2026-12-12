(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:30000})
.factory('HttpInterceptor',['$q','$window','AuthService',function($q,$window,AuthService){
return{
request:function(config){
if(config.url.indexOf('/api/')!==-1){
var token=AuthService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
}
return config;
},responseError:function(rejection){
if(rejection.status===401){
AuthService.logout();
$window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}])
.config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('HttpInterceptor');
}]);
})();