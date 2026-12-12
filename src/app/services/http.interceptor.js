(function(){
'use strict';
angular.module('creditCardApp').factory('HttpInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
const token=$window.sessionStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;
},responseError:function(rejection){
console.error('HTTP Error:',rejection);
return $q.reject(rejection);
}};
}]);
})();