(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
var token='mock-auth-token-12345';
var userId='user-001';
return{
getToken:function(){return token;},
getUserId:function(){return userId;},
isAuthenticated:function(){return!!token;},
setAuthHeader:function(config){
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
}
};
}]);
angular.module('creditCardApp').config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push(['AuthFactory',function(AuthFactory){
return{
request:function(config){
if(config.url.indexOf('/api/')!==-1){
return AuthFactory.setAuthHeader(config);
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
console.error('Unauthorized access');
}
return Promise.reject(rejection);
}
};
}]);
}]);
})();