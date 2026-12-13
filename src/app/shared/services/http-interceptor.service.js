(function(){
'use strict';
angular.module('creditCardApp').factory('HttpInterceptorService',['$q','$injector',function($q,$injector){
return{
request:function(config){
const token=localStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
const $rootScope=$injector.get('$rootScope');
$rootScope.$broadcast('http:error',rejection);
return $q.reject(rejection);
}
};
}]);
})();