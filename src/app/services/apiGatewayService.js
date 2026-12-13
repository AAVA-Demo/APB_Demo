(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',['$http','$q','$window','$httpParamSerializer',function($http,$q,$window,$httpParamSerializer){
var self=this;
var API_BASE_URL='/api';
self.request=function(config){
var token=$window.localStorage.getItem('authToken');
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
};
self.responseError=function(rejection){
if(rejection.status===401){
$window.location.href='#!/login';
}
return $q.reject(rejection);
};
self.get=function(endpoint,params){
var config={method:'GET',url:API_BASE_URL+endpoint,params:params||{}};
return $http(config).then(function(response){
return response.data;
}).catch(function(error){
console.error('API GET Error:',error);
return $q.reject(error);
});
};
self.post=function(endpoint,data){
var config={method:'POST',url:API_BASE_URL+endpoint,data:data};
return $http(config).then(function(response){
return response.data;
}).catch(function(error){
console.error('API POST Error:',error);
return $q.reject(error);
});
};
}]);
})();