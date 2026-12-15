(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var vm=this;
vm.getUserId=function(){
var deferred=$q.defer();
var userId=localStorage.getItem('userId')||'user123';
deferred.resolve(userId);
return deferred.promise;
};
vm.getUserProfile=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve({userId:'user123',name:'John Doe',email:'john.doe@example.com'});
},200);
return deferred.promise;
};
}]);
})();