(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var token=null;
this.getUserToken=function(){
if(token)return $q.resolve(token);
var stored=$window.localStorage.getItem('authToken');
if(stored){
token=stored;
return $q.resolve(token);
}
return $q.reject('No token available');
};
this.setToken=function(t){
token=t;
$window.localStorage.setItem('authToken',t);
};
this.clearToken=function(){
token=null;
$window.localStorage.removeItem('authToken');
};
}]);
})();