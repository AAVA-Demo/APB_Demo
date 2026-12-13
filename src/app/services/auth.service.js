(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var self=this;
self.getUserId=function(){
var userId=$window.sessionStorage.getItem('userId');
if(!userId){userId='user123';$window.sessionStorage.setItem('userId',userId);}
return userId;
};
self.isAuthenticated=function(){
return !!self.getUserId();
};
}]);
})();