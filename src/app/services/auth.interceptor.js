(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',AuthInterceptor);
AuthInterceptor.$inject=['$q','$window'];
function AuthInterceptor($q,$window){
return{
request:function(config){
var token=$window.localStorage.getItem('authToken')||'mock-jwt-token';
if(token){config.headers.Authorization='Bearer '+token;}
return config;
},
responseError:function(rejection){
if(rejection.status===401){$window.location.href='#!/login';}
return $q.reject(rejection);
}
};
}
})();