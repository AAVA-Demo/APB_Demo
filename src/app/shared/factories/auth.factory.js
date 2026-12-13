(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
var token=null;
return{
authenticate:function(){
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
return token;
},
isAuthenticated:function(){
token=$window.sessionStorage.getItem('authToken');
return!!token;
},
getToken:function(){
return $window.sessionStorage.getItem('authToken');
},
logout:function(){
$window.sessionStorage.removeItem('authToken');
token=null;
}
};
}]).config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push(['$q','$window',function($q,$window){
return{
request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.sessionStorage.removeItem('authToken');
window.location.href='#!/login';
}
return $q.reject(rejection);
}
};
}]);
}]);
})();