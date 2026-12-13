(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',['$q','$injector',function($q,$injector){
return{
request:function(config){
var AuthService=$injector.get('AuthService');
var token=AuthService.getToken();
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(rejection){
if(rejection.status===401){
var AuthService=$injector.get('AuthService');
AuthService.clearToken();
}
return $q.reject(rejection);
}
};
}]);
})();