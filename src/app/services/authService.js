(function(){
'use strict';
angular.module('creditCardApp').service('authService',['$http','$window','$q','API_CONFIG',function($http,$window,$q,API_CONFIG){
var self=this;
self.isAuthenticated=function(){
var token=$window.localStorage.getItem('jwt_token');
if(!token)return false;
try{
var payload=JSON.parse(atob(token.split('.')[1]));
var expiry=payload.exp*1000;
return Date.now()<expiry;
}catch(e){
return false;
}
};
self.getToken=function(){
return $window.localStorage.getItem('jwt_token');
};
self.setToken=function(token){
$window.localStorage.setItem('jwt_token',token);
};
self.logout=function(){
$window.localStorage.removeItem('jwt_token');
};
self.login=function(credentials){
var deferred=$q.defer();
$http.post(API_CONFIG.baseUrl+'/auth/login',credentials,{timeout:API_CONFIG.timeout}).then(function(response){
if(response.data&&response.data.token){
self.setToken(response.data.token);
deferred.resolve(response.data);
}else{
deferred.reject('Invalid response');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);})();