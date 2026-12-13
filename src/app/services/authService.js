(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var token=null;
this.validateSession=function(){
var deferred=$q.defer();
token=$window.sessionStorage.getItem('authToken');
if(token){
deferred.resolve({valid:true,token:token});
}else{
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
deferred.resolve({valid:true,token:token});
}
return deferred.promise;
};
this.getToken=function(){
return token||$window.sessionStorage.getItem('authToken');
};
}]);
})();