(function(){
'use strict';
angular.module('creditCardApp').factory('AuthInterceptor',['$q','$window','$location',function($q,$window,$location){
return{
request:function(config){
const token=$window.localStorage.getItem('authToken')||'demo-token-12345';
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.localStorage.removeItem('authToken');
$location.path('/login');
}
return $q.reject(rejection);
}
};
}]);
})();