(function(){
'use strict';
angular.module('creditCardApp').factory('APIFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const baseURL='/api';
const factory={};
factory.get=function(endpoint,params){
const config={headers:{'Authorization':'Bearer '+AuthService.getToken()},params:params||{}};
return $http.get(baseURL+endpoint,config).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
factory.post=function(endpoint,data){
const config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
return $http.post(baseURL+endpoint,data,config).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
return factory;
}]);
})();