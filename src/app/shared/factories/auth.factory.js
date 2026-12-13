(function(){
'use strict';
angular.module('creditCardApp.shared')
.factory('AuthFactory',['$window','$location',function($window,$location){
var service={
setToken:function(token){
sessionStorage.setItem('authToken',token);
},
getToken:function(){
return sessionStorage.getItem('authToken');
},
clearToken:function(){
sessionStorage.removeItem('authToken');
},
isAuthenticated:function(){
return!!sessionStorage.getItem('authToken');
},
logout:function(){
this.clearToken();
$location.path('/login');
}
};
if(!service.getToken()){
service.setToken('mock-jwt-token-'+Date.now());
}
return service;
}]);
})();