(function(){
'use strict';
angular.module('creditCardApp').service('authService',['$http','$window','$q','API_BASE_URL',function($http,$window,$q,API_BASE_URL){
const self=this;
self.validateSession=function(){
const token=$window.sessionStorage.getItem('authToken');
if(!token){return $q.reject('No token found');}
return $http.get(`${API_BASE_URL}/auth/validate`,{headers:{Authorization:`Bearer ${token}`}}).then(res=>res.data).catch(err=>{console.error('Session validation failed',err);return $q.reject(err);});
};
self.getToken=function(){return $window.sessionStorage.getItem('authToken')||'mock-token-12345';};
}]);
})();