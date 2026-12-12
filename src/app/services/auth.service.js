(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
const self=this;
self.getCurrentUser=function(){
const user=$window.sessionStorage.getItem('currentUser');
if(user){
return JSON.parse(user);
}
return{userId:'user123',userName:'Demo User',email:'demo@example.com'};
};
self.getUserId=function(){
return self.getCurrentUser().userId;
};
self.isAuthenticated=function(){
return!!self.getCurrentUser();
};
}]);
})();