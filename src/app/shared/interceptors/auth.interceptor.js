(function(){
'use strict';
angular.module('creditCardApp.shared')
.factory('AuthInterceptor',['$q','$injector','$window',function($q,$injector,$window){
return{
request:function(config){
var token=sessionStorage.getItem('authToken');
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401||rejection.status===403){
sessionStorage.removeItem('authToken');
var $location=$injector.get('$location');
$location.path('/login');
}
return $q.reject(rejection);
}
};
}]);
})();