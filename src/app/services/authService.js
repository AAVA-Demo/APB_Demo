(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var token=null;
this.login=function(credentials){
var deferred=$q.defer();
$http.post('/api/auth/login',credentials).then(function(response){
token=response.data.token;
$window.sessionStorage.setItem('authToken',token);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.logout=function(){
token=null;
$window.sessionStorage.removeItem('authToken');
};
this.getToken=function(){
if(!token){
token=$window.sessionStorage.getItem('authToken');
}
return token;
};
this.isAuthenticated=function(){
return!!this.getToken();
};
}]);
})();