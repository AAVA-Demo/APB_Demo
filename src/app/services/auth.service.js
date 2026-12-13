(function(){
'use strict';
angular.module('app').service('AuthService',['$http','$window','$q','API_BASE',function($http,$window,$q,API_BASE){
var self=this;
var currentUser={userId:'USR12345',token:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'};
this.getUserId=function(){
return currentUser.userId;
};
this.getToken=function(){
return currentUser.token;
};
this.isAuthenticated=function(){
return !!currentUser.token;
};
}]);
})();