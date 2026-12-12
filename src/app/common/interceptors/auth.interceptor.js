(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',['AuthService','$q',function(AuthService,$q){
return{
request:function(config){
var token=AuthService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
AuthService.logout();
window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}]);
})();