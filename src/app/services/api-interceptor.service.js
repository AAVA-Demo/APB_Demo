(function(){
'use strict';
angular.module('creditCardApp').factory('ApiInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){config.headers=config.headers||{};config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401||rejection.status===403){console.error('Authentication error:',rejection);}
return $q.reject(rejection);}};
}]);
})();