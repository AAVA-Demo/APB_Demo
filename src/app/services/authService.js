(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$location','$q','API_CONFIG',function($http,$window,$location,$q,API_CONFIG){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
$location.path('/login');
return $q.reject('No token');
}
var deferred=$q.defer();
$http.get(API_CONFIG.BASE_URL+'/auth/validate').then(function(response){
deferred.resolve(response.data);
},function(error){
$window.sessionStorage.removeItem('authToken');
$location.path('/login');
deferred.reject(error);
});
return deferred.promise;
};
self.getUserId=function(){
return $window.sessionStorage.getItem('userId')||'user123';
};
self.setAuth=function(token,userId){
$window.sessionStorage.setItem('authToken',token);
$window.sessionStorage.setItem('userId',userId);
};
self.logout=function(){
$window.sessionStorage.clear();
$location.path('/login');
};
}]);
})();