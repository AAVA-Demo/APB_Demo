(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getUserProfile=function(){
var deferred=$q.defer();
var mockProfile={
userId:'U001',
userName:'John Doe',
email:'john.doe@example.com',
cardIds:['C001','C002','C003']
};
setTimeout(function(){
deferred.resolve(mockProfile);
},300);
return deferred.promise;
};
}]);
})();