(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.currentUser=null;
self.token=null;
self.getCurrentUser=function(){
if(self.currentUser)return self.currentUser;
var storedUser=$window.localStorage.getItem('currentUser');
if(storedUser){
self.currentUser=JSON.parse(storedUser);
return self.currentUser;
}
return{userId:'user123',name:'Demo User'};
};
self.getToken=function(){
if(self.token)return self.token;
var storedToken=$window.localStorage.getItem('authToken');
if(storedToken){
self.token=storedToken;
return self.token;
}
return'demo-token-12345';
};
self.setUser=function(user){
self.currentUser=user;
$window.localStorage.setItem('currentUser',JSON.stringify(user));
};
self.setToken=function(token){
self.token=token;
$window.localStorage.setItem('authToken',token);
};
}]);
})();