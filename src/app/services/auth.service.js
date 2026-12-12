(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var vm=this;
vm.getUserId=function(){
var userId=$window.sessionStorage.getItem('userId');
if(!userId){
userId='user123';
$window.sessionStorage.setItem('userId',userId);
}
return userId;
};
vm.isAuthenticated=function(){
return !!vm.getUserId();
};
}]);
})();