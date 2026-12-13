(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$window','$q',function($http,$window,$q){
const TOKEN_KEY='cc_auth_token';
const service={
getToken:function(){
return $window.sessionStorage.getItem(TOKEN_KEY)||'mock-jwt-token-12345';
},
setToken:function(token){
$window.sessionStorage.setItem(TOKEN_KEY,token);
},
validateUser:function(){
const deferred=$q.defer();
const token=this.getToken();
if(token){
deferred.resolve({userId:'user-001',username:'demo@example.com'});
}else{
deferred.reject('No auth token');
}
return deferred.promise;
},
getAuthHeaders:function(){
return{Authorization:'Bearer '+this.getToken()};
}
};
return service;
}]);
})();