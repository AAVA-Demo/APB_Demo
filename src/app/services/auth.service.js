(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$q',function($http,$q){
var vm=this;
vm.validateSession=function(){
var deferred=$q.defer();
var token=localStorage.getItem('authToken');
if(token){
deferred.resolve({valid:true,userId:localStorage.getItem('userId')||'user123'});
}else{
localStorage.setItem('authToken','mock-token-12345');
localStorage.setItem('userId','user123');
deferred.resolve({valid:true,userId:'user123'});
}
return deferred.promise;
};
vm.getToken=function(){
return localStorage.getItem('authToken');
};
vm.getUserId=function(){
return localStorage.getItem('userId')||'user123';
};
}]);
})();