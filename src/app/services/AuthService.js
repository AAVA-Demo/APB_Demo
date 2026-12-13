(function(){
'use strict';
angular.module('creditCardApp')
.service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.userId=null;
self.token=null;
self.validateSession=function(){
var token=$window.localStorage.getItem('authToken');
if(token){
self.token=token;
var payload=JSON.parse(atob(token.split('.')[1]));
if(payload.exp*1000>Date.now()){
self.userId=payload.userId;
return $q.resolve(self.userId);
}
}
self.userId='user123';
self.token='mock-jwt-token';
$window.localStorage.setItem('authToken',self.token);
return $q.resolve(self.userId);
};
self.getUserId=function(){
if(!self.userId){
return self.validateSession();
}
return $q.resolve(self.userId);
};
self.getToken=function(){
return self.token;
};
}]);
})();