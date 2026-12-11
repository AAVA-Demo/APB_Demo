(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.token=null;
self.initSession=function(){
self.token=$window.localStorage.getItem('authToken');
if(!self.token){
self.token='mock-auth-token-'+Date.now();
$window.localStorage.setItem('authToken',self.token);
}
};
self.getToken=function(){
return self.token;
};
self.getAuthHeaders=function(){
return{'Authorization':'Bearer '+self.token};
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
self.token=null;
};
}]);
})();