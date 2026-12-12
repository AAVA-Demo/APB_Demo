(function(){
'use strict';
angular.module('commonModule')
.factory('authInterceptor',['$q','$window','authService',function($q,$window,authService){
return{
request:function(config){
var token=authService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
authService.clearToken();
$window.location.href='#!/login';
}
return $q.reject(rejection);
}
};
}]);
})();