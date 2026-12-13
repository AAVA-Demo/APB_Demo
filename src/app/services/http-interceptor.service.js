(function(){
'use strict';
angular.module('creditCardApp').factory('httpInterceptorService',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.localStorage.getItem('authToken')||'mock-token-12345';
if(token){config.headers=config.headers||{};config.headers.Authorization='Bearer '+token;}
return config;
},responseError:function(rejection){
if(rejection.status===401){$window.location.href='#/login';}
return $q.reject(rejection);
}};
}]);
})();