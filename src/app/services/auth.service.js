(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var vm=this;
vm.token=null;
vm.userId='user123';
vm.authenticate=function(){
var deferred=$q.defer();
if(vm.token){
deferred.resolve(vm.token);
return deferred.promise;
}
vm.token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',vm.token);
$window.sessionStorage.setItem('userId',vm.userId);
deferred.resolve(vm.token);
return deferred.promise;
};
vm.getToken=function(){
if(!vm.token){
vm.token=$window.sessionStorage.getItem('authToken');
}
return vm.token;
};
vm.getUserId=function(){
if(!vm.userId){
vm.userId=$window.sessionStorage.getItem('userId')||'user123';
}
return vm.userId;
};
vm.isAuthenticated=function(){
return!!vm.getToken();
};
vm.logout=function(){
vm.token=null;
vm.userId=null;
$window.sessionStorage.removeItem('authToken');
$window.sessionStorage.removeItem('userId');
};
}]);
})();