(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http','$q',function($window,$http,$q){
const self=this;
self.token=null;
self.userId=null;
self.initSession=function(){
const storedToken=$window.sessionStorage.getItem('authToken');
const storedUserId=$window.sessionStorage.getItem('userId');
if(storedToken&&storedUserId){
self.token=storedToken;
self.userId=storedUserId;
}else{
self.token='mock-jwt-token-12345';
self.userId='user-001';
$window.sessionStorage.setItem('authToken',self.token);
$window.sessionStorage.setItem('userId',self.userId);
}
};
self.getAuthToken=function(){
return self.token;
};
self.getUserId=function(){
return self.userId;
};
self.validateSession=function(){
const deferred=$q.defer();
if(self.token){
deferred.resolve(true);
}else{
deferred.reject(false);
}
return deferred.promise;
};
}]);
})();