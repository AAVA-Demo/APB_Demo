(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$q','$window','AUTH_CONFIG','API_CONFIG',function($http,$q,$window,AUTH_CONFIG,API_CONFIG){
const self=this;
this.validateSession=function(){
const token=$window.localStorage.getItem(AUTH_CONFIG.tokenKey);
if(!token){
return $q.reject('No token found');
}
return $http({method:'GET',url:`${API_CONFIG.baseUrl}/auth/validate`,headers:{'Authorization':`Bearer ${token}`},timeout:API_CONFIG.timeout}).then(response=>{
if(response.data&&response.data.userId){
return response.data.userId;
}
return $q.reject('Invalid session');
}).catch(error=>{
$window.localStorage.removeItem(AUTH_CONFIG.tokenKey);
return $q.reject(error);
});
};
this.getToken=function(){
return $window.localStorage.getItem(AUTH_CONFIG.tokenKey);
};
this.setToken=function(token){
$window.localStorage.setItem(AUTH_CONFIG.tokenKey,token);
};
this.logout=function(){
$window.localStorage.removeItem(AUTH_CONFIG.tokenKey);
};
}]);
})();