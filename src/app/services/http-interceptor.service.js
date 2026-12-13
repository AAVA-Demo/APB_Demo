(function(){
'use strict';
angular.module('creditCardApp').factory('httpInterceptorService',['$q','AuthService',function($q,AuthService){
return{
request:function(config){
var token=AuthService.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},responseError:function(rejection){
if(rejection.status===401){
console.error('Unauthorized access');
}
return $q.reject(rejection);
}
};
}]);
})();