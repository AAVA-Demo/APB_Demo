(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','API_CONFIG','AuthFactory',UserProfileService]);
function UserProfileService($http,$q,API_CONFIG,AuthFactory){
var vm=this;
vm.getUserProfile=getUserProfile;
function getUserProfile(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/user/profile').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockProfile={userId:'u1',name:'John Doe',email:'john.doe@example.com',cardIds:['c1','c2','c3']};
deferred.resolve(mockProfile);
});
return deferred.promise;
}
}
})();