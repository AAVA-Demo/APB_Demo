(function(){
'use strict';
angular.module('creditCardApp').factory('authInterceptor',['$window','$location','$q',function($window,$location,$q){
return{request:function(config){
var token=$window.localStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;
},responseError:function(rejection){
if(rejection.status===401){$window.localStorage.removeItem('authToken');$location.path('/login');}
return $q.reject(rejection);
}};
}]);
})();