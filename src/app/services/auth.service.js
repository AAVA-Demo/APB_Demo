(function(){
'use strict';
angular.module('creditCardApp')
.service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.currentUser=null;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
self.currentUser={userId:'user123',token:token};
return self.currentUser;
};
self.getUserContext=function(){
if(!self.currentUser){
self.validateSession();
}
return self.currentUser;
};
self.getAuthHeaders=function(){
var user=self.getUserContext();
return{'Authorization':'Bearer '+user.token};
};
}]);
})();