(function(){
'use strict';
angular.module('creditCardApp').config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('httpInterceptor');
}]).factory('httpInterceptor',['$q','$window','$location',function($q,$window,$location){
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
$location.path('/login');
}
return $q.reject(rejection);
}
};
}]);
})();