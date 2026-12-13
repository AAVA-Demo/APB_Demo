(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
function getUserProfile(){
var deferred=$q.defer();
var mockProfile={
userId:'u1',
name:'John Doe',
email:'john.doe@example.com',
cardIds:['c1','c2','c3']
};
deferred.resolve(mockProfile);
return deferred.promise;
}
return{getUserProfile:getUserProfile};
}]);
})();