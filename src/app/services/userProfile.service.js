(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var currentUser={userId:'u1',name:'John Doe',email:'john@example.com'};
this.getCurrentUser=function(){
var deferred=$q.defer();
deferred.resolve(currentUser);
return deferred.promise;
};
}]);
})();