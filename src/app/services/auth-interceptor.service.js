(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.localStorage.getItem('authToken')||'demo-jwt-token-12345';
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(rejection){
if(rejection.status===401||rejection.status===403){
alert('Authentication error. Please login again.');
}
return $q.reject(rejection);
}};
}]);
})();