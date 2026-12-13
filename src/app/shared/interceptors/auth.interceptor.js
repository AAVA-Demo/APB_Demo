(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',['$q',function($q){
return{request:function(config){
var token=localStorage.getItem('authToken')||'mock-jwt-token-12345';
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
return config;},responseError:function(rejection){
if(rejection.status===401){
console.error('Authentication error');
}
return $q.reject(rejection);}};
}]);
})();