(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',UserProfileService);
UserProfileService.$inject=['$http','$q'];
function UserProfileService($http,$q){
const API_BASE='/api/users';
this.getUserProfile=function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockProfile=function(){
return{userId:'U001',name:'John Doe',email:'john.doe@example.com',ownedCardIds:['CC001','CC002','CC003']};
};
}
})();