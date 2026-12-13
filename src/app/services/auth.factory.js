(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
var token=null;
return{
getToken:function(){return token||$window.sessionStorage.getItem('authToken');},
setToken:function(t){token=t;$window.sessionStorage.setItem('authToken',t);},
clearToken:function(){token=null;$window.sessionStorage.removeItem('authToken');},
addAuthHeader:function(config){
var t=this.getToken();
if(t){config.headers=config.headers||{};config.headers.Authorization='Bearer '+t;}
return config;
}
};
}]);
angular.module('creditCardApp').config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push(['AuthFactory','$q',function(AuthFactory,$q){
return{
request:function(config){return AuthFactory.addAuthHeader(config);},
responseError:function(rejection){if(rejection.status===401){AuthFactory.clearToken();}
return $q.reject(rejection);}
};
}]);
}]);
})();